import { TrendingUp } from 'lucide-react';
import { CurrencyDropdownTrigger } from './currencyDropDown';
import { MoreOptionsWithDatePicker } from './MoreOptionsWithDatePicker';
import { useState } from 'react';
import { TimeRangeNavButtons } from './TimeRangeNavButtons';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function CashBalanceChartYearly() {
  const [hoveredPoint, setHoveredPoint] = useState<{ x: number; y: number; value: string; month: string } | null>(null);

  return (
    <div className="bg-white rounded-[16px] sm:rounded-[20px] flex-1 p-2 sm:p-[8px] pt-4 sm:pt-[20px]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-[4px] mb-[8px]">
        <h3 className="font-['Inter',sans-serif] font-semibold text-[14px] leading-[20px] text-[#181d27]">
          Total Cash Balance
        </h3>
        
        {/* Filters */}
        <div className="flex items-center gap-[8px] overflow-x-auto min-w-0">
          <TimeRangeNavButtons />
          <MoreOptionsWithDatePicker variant="compact" />
        </div>
      </div>

      {/* Amount */}
      <div className="flex items-center gap-[2px] px-[6px] mb-[8px]">
        <p className="font-['Inter',sans-serif] font-semibold text-[24px] leading-[32px] text-[#181d27]">
          $42,330,635<span className="text-[#717680]">.00</span>
        </p>
        <CurrencyDropdownTrigger
          buttonClassName="p-[8px] rounded-[12px] hover:bg-[#fafafa] transition-colors"
          iconClassName="size-[20px] text-[#717680]"
        />
      </div>

      {/* Trend */}
      <div className="flex items-center gap-[8px] px-[6px] mb-[8px]">
        <div className="flex items-center gap-[4px]">
          <TrendingUp className="size-[12px] text-[#17B26A]" strokeWidth={1.5} />
          <span className="font-['Inter',sans-serif] font-medium text-[10px] leading-[12px] text-[#079455]">
            3.6%
          </span>
        </div>
        <span className="font-['Inter',sans-serif] font-medium text-[12px] leading-[18px] text-[#535862]">
          past year
        </span>
      </div>

      {/* Chart */}
      <div className="h-[200px] sm:h-[240px] md:h-[280px] relative">
        {/* Y-axis */}
        <div className="absolute inset-0 flex flex-col justify-between">
          {['$50M', '$40M', '$30M', '$20M', '$10M', '$100K'].map((label, i) => (
            <div key={i} className="flex items-center gap-[24px] h-[17px]">
              <span className="font-['Inter',sans-serif] text-[12px] leading-[18px] text-[#535862] w-[40px] text-right">
                {label}
              </span>
              <div className="flex-1 h-px bg-[#F5F5F5]" />
            </div>
          ))}
        </div>

        {/* Chart Line */}
        <div 
          className="absolute left-[64px] right-[24px] top-0 bottom-[52px]"
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const monthIndex = Math.floor((x / rect.width) * 12);
            if (monthIndex >= 0 && monthIndex < 12) {
              // Sample values for demonstration
              const values = ['$15.5m', '$18.2m', '$22.1m', '$25.8m', '$28.3m', '$31.5m', '$34.2m', '$36.8m', '$38.5m', '$40.1m', '$41.5m', '$42.3m'];
              setHoveredPoint({
                x: (x / rect.width) * 100,
                y: (y / rect.height) * 100,
                value: values[monthIndex],
                month: MONTHS[monthIndex]
              });
            }
          }}
          onMouseLeave={() => setHoveredPoint(null)}
        >
          <svg className="size-full" viewBox="0 0 685 188" fill="none" preserveAspectRatio="none">
            <defs>
              <linearGradient id="chartGradientYear" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#717680" stopOpacity="0.05" />
                <stop offset="100%" stopColor="#717680" stopOpacity="0" />
              </linearGradient>
            </defs>
            {/* Background gradient */}
            <path
              d="M1 100 L58 90 L115 80 L172 70 L229 65 L286 60 L343 55 L400 50 L457 45 L514 40 L571 35 L628 32 L685 30 L685 188 L1 188 Z"
              fill="url(#chartGradientYear)"
            />
            {/* Chart line */}
            <path
              d="M1 100 L58 90 L115 80 L172 70 L229 65 L286 60 L343 55 L400 50 L457 45 L514 40 L571 35 L628 32 L685 30"
              stroke="#0060F0"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Hover Tooltip */}
        {hoveredPoint && (
          <div 
            className="absolute bg-[#13161b] text-white rounded-[8px] px-[12px] py-[8px] pointer-events-none shadow-[0px_1px_2px_0px_rgba(0,0,0,0.4)] z-10"
            style={{ 
              left: `calc(64px + ${hoveredPoint.x}%)`,
              top: `${hoveredPoint.y}%`,
              transform: 'translate(-50%, -120%)'
            }}
          >
            <div className="text-center">
              <p className="font-['Inter',sans-serif] font-semibold text-[14px] leading-[20px] whitespace-nowrap">
                {hoveredPoint.value}
              </p>
              <p className="font-['Inter',sans-serif] font-normal text-[10px] leading-[12px] text-[#d0d5dd] whitespace-nowrap">
                {hoveredPoint.month} 10, 2025
              </p>
            </div>
            {/* Arrow */}
            <div className="absolute left-1/2 bottom-[-4px] -translate-x-1/2 w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[4px] border-t-[#13161b]" />
          </div>
        )}

        {/* Hover indicator dot */}
        {hoveredPoint && (
          <div 
            className="absolute size-[8px] bg-[#0060F0] rounded-full border-2 border-white pointer-events-none z-10"
            style={{ 
              left: `calc(64px + ${hoveredPoint.x}%)`,
              top: `${hoveredPoint.y}%`,
              transform: 'translate(-50%, -50%)'
            }}
          />
        )}

        {/* X-axis */}
        <div className="absolute bottom-0 left-[64px] right-[24px] flex justify-between">
          {MONTHS.map((month) => (
            <span key={month} className="font-['Inter',sans-serif] text-[12px] leading-[18px] text-[#535862] text-center">
              {month}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
