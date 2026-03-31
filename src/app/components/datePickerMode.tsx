import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface DatePickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (startDate: Date, endDate: Date | null) => void;
  initialStartDate?: Date;
  initialEndDate?: Date | null;
}

export function DatePickerModal({ 
  isOpen, 
  onClose, 
  onApply, 
  initialStartDate = new Date(), 
  initialEndDate = null 
}: DatePickerModalProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [startDate, setStartDate] = useState<Date | null>(initialStartDate);
  const [endDate, setEndDate] = useState<Date | null>(initialEndDate);
  const [isSelectingEnd, setIsSelectingEnd] = useState(false);

  if (!isOpen) return null;

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay(); // 0 = Sunday
    
    // Adjust to Monday = 0
    const adjustedStartDay = startingDayOfWeek === 0 ? 6 : startingDayOfWeek - 1;
    return { daysInMonth, adjustedStartDay };
  };

  const { daysInMonth, adjustedStartDay } = getDaysInMonth(currentMonth);
  
  // Previous month's days
  const prevMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1);
  const daysInPrevMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 0).getDate();
  
  const handleDateClick = (day: number, isCurrentMonth: boolean) => {
    let selectedDate: Date;
    
    if (isCurrentMonth) {
      selectedDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    } else {
      // Previous month day
      selectedDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, day);
    }
    
    if (!isSelectingEnd && !endDate) {
      setStartDate(selectedDate);
      setIsSelectingEnd(true);
    } else if (isSelectingEnd) {
      if (startDate && selectedDate < startDate) {
        // If selected date is before start date, swap them
        setEndDate(startDate);
        setStartDate(selectedDate);
      } else {
        setEndDate(selectedDate);
      }
      setIsSelectingEnd(false);
    } else {
      // Reset selection
      setStartDate(selectedDate);
      setEndDate(null);
      setIsSelectingEnd(true);
    }
  };

  const isDateSelected = (day: number, isCurrentMonth: boolean) => {
    if (!startDate) return false;
    
    const checkDate = isCurrentMonth
      ? new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)
      : new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, day);
    
    const isSameAsStart = startDate && 
      checkDate.getDate() === startDate.getDate() &&
      checkDate.getMonth() === startDate.getMonth() &&
      checkDate.getFullYear() === startDate.getFullYear();
    
    const isSameAsEnd = endDate && 
      checkDate.getDate() === endDate.getDate() &&
      checkDate.getMonth() === endDate.getMonth() &&
      checkDate.getFullYear() === endDate.getFullYear();
    
    return isSameAsStart || isSameAsEnd;
  };

  const formatDate = (date: Date | null) => {
    if (!date) return 'Select date';
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 
                      'July', 'August', 'September', 'October', 'November', 'December'];

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const handleApply = () => {
    if (startDate) {
      onApply(startDate, endDate);
      onClose();
    }
  };

  const handleCancel = () => {
    setStartDate(initialStartDate);
    setEndDate(initialEndDate);
    setIsSelectingEnd(false);
    onClose();
  };

  // Build calendar days array
  const calendarDays: { day: number; isCurrentMonth: boolean; isToday: boolean }[] = [];
  
  // Previous month days
  for (let i = adjustedStartDay - 1; i >= 0; i--) {
    calendarDays.push({
      day: daysInPrevMonth - i,
      isCurrentMonth: false,
      isToday: false
    });
  }
  
  // Current month days
  const today = new Date();
  for (let day = 1; day <= daysInMonth; day++) {
    const isToday = 
      day === today.getDate() &&
      currentMonth.getMonth() === today.getMonth() &&
      currentMonth.getFullYear() === today.getFullYear();
    
    calendarDays.push({
      day,
      isCurrentMonth: true,
      isToday
    });
  }
  
  // Next month days to fill the grid
  const remainingDays = 42 - calendarDays.length; // 6 rows × 7 days
  for (let day = 1; day <= remainingDays; day++) {
    calendarDays.push({
      day,
      isCurrentMonth: false,
      isToday: false
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={handleCancel}>
      <div 
        className="bg-white rounded-[20px] shadow-[0px_24px_48px_-12px_rgba(10,13,18,0.18)] w-[450px]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-[24px] py-[20px] border-b border-[#EAECF0]">
          <div className="flex items-center justify-between mb-[16px]">
            <button 
              onClick={handlePrevMonth}
              className="p-[6px] rounded-[8px] hover:bg-[#fafafa] transition-colors"
            >
              <ChevronLeft className="size-[20px] text-[#717680]" strokeWidth={1.67} />
            </button>
            <p className="font-['Inter',sans-serif] font-semibold text-[14px] leading-[20px] text-[#414651]">
              {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
            </p>
            <button 
              onClick={handleNextMonth}
              className="p-[6px] rounded-[8px] hover:bg-[#fafafa] transition-colors"
            >
              <ChevronRight className="size-[20px] text-[#717680]" strokeWidth={1.67} />
            </button>
          </div>

          {/* Date Inputs */}
          <div className="flex items-center gap-[12px]">
            <button
              onClick={() => setIsSelectingEnd(false)}
              className="flex-1 bg-white border border-[#d5d7da] rounded-[12px] px-[12px] py-[8px] text-left hover:border-[#0060f0] transition-colors"
            >
              <p className="font-['Inter',sans-serif] font-normal text-[14px] leading-[20px] text-[#181d27]">
                {formatDate(startDate)}
              </p>
            </button>
            <span className="font-['Inter',sans-serif] font-normal text-[16px] leading-[24px] text-[#717680]">
              –
            </span>
            <button
              onClick={() => setIsSelectingEnd(true)}
              className="flex-1 bg-white border border-[#d5d7da] rounded-[12px] px-[12px] py-[8px] text-left hover:border-[#0060f0] transition-colors"
            >
              <p className="font-['Inter',sans-serif] font-normal text-[14px] leading-[20px] text-[#181d27]">
                {formatDate(endDate)}
              </p>
            </button>
          </div>
        </div>

        {/* Calendar */}
        <div className="px-[24px] py-[20px]">
          {/* Weekday Headers */}
          <div className="grid grid-cols-7 gap-[4px_0px] mb-[4px]">
            {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((day) => (
              <div key={day} className="size-[40px] flex items-center justify-center">
                <p className="font-['Inter',sans-serif] font-medium text-[14px] leading-[20px] text-[#414651]">
                  {day}
                </p>
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="grid grid-cols-7 gap-[4px_0px]">
            {calendarDays.map((dayInfo, index) => {
              const isSelected = isDateSelected(dayInfo.day, dayInfo.isCurrentMonth);
              
              return (
                <button
                  key={index}
                  onClick={() => handleDateClick(dayInfo.day, dayInfo.isCurrentMonth)}
                  className={`
                    size-[40px] rounded-full flex items-center justify-center
                    transition-colors relative
                    ${isSelected 
                      ? 'bg-[#0060f0] text-white' 
                      : dayInfo.isCurrentMonth
                        ? 'text-[#414651] hover:bg-[#f5f5f5]'
                        : 'text-[#717680] hover:bg-[#fafafa]'
                    }
                  `}
                >
                  <span className={`
                    font-['Inter',sans-serif] text-[14px] leading-[20px]
                    ${isSelected ? 'font-medium' : 'font-normal'}
                  `}>
                    {dayInfo.day}
                  </span>
                  {/* Blue dot indicator for "today" or events */}
                  {dayInfo.isToday && !isSelected && (
                    <div className="absolute bottom-[4px] size-[5px] bg-[#0060f0] rounded-full" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-[24px] py-[20px] border-t border-[#EAECF0] flex gap-[12px]">
          <button
            onClick={handleCancel}
            className="flex-1 bg-white border border-[#d5d7da] rounded-[12px] px-[12px] py-[12px] hover:bg-[#fafafa] transition-colors"
          >
            <span className="font-['Inter',sans-serif] font-semibold text-[14px] leading-[20px] text-[#014bbc]">
              Cancel
            </span>
          </button>
          <button
            onClick={handleApply}
            disabled={!startDate}
            className="flex-1 bg-[#0060f0] rounded-[12px] px-[12px] py-[12px] hover:bg-[#0050d0] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span className="font-['Inter',sans-serif] font-semibold text-[14px] leading-[20px] text-white">
              Apply
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
