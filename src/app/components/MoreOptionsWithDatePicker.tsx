import { useState } from 'react';
import { MoreVertical } from 'lucide-react';
import { DatePickerModal } from './datePickerMode';

interface MoreOptionsWithDatePickerProps {
  variant?: 'default' | 'compact';
}

export function MoreOptionsWithDatePicker({ variant = 'default' }: MoreOptionsWithDatePickerProps) {
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);

  const handleApply = (startDate: Date, endDate: Date | null) => {
    // You can use the selected dates to filter chart data
    console.log('Date range selected:', startDate, endDate);
  };

  const isCompact = variant === 'compact';

  return (
    <>
      <button
        onClick={() => setIsDatePickerOpen(true)}
        className={
          isCompact
            ? 'bg-[#fafafa] rounded-[12px] p-[4px] size-[38px] flex items-center justify-center hover:bg-[#e9eaeb] transition-colors'
            : 'bg-[#FAFAFA] p-2 rounded-xl hover:bg-[#ECECEC] transition-colors'
        }
      >
        <MoreVertical
          className={isCompact ? 'size-[16px] text-[#181d27]' : 'w-4 h-4 text-[#181D27]'}
          strokeWidth={isCompact ? 2 : undefined}
        />
      </button>

      <DatePickerModal
        isOpen={isDatePickerOpen}
        onClose={() => setIsDatePickerOpen(false)}
        onApply={handleApply}
      />
    </>
  );
}
