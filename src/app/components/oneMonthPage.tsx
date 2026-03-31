import { useState } from 'react';
import { TrendingUp } from 'lucide-react';
import { CurrencyDropdownTrigger } from './currencyDropDown';
import { TimeRangeNavButtons } from './TimeRangeNavButtons';
import { MoreOptionsWithDatePicker } from './MoreOptionsWithDatePicker';

const MONTHS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '25', '26', '27', '28', '29', '30'];

// Sample values matching the chart trend
const DAY_VALUES = [
  '$3.2M', '$3.4M', '$3.5M', '$3.6M', '$3.7M', '$3.8M', '$3.9M', '$3.95M', '$4.0M', '$4.05M',
  '$4.1M', '$4.15M', '$4.2M', '$4.25M', '$4.3M', '$4.35M', '$4.4M', '$4.45M', '$4.5M', '$4.55M',
  '$4.6M', '$4.65M', '$4.7M', '$4.72M', '$4.74M', '$4.73M', '$4.71M', '$4.68M', '$4.66M', '$4.64M'
];

export function CashBalanceChart() {
  const [hoveredPoint, setHoveredPoint] = useState<{ x: number; y: number; value: string; day: string } | null>(null);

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
          $4,746,264<span className="text-[#717680]">.55</span>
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
          past month
        </span>
      </div>

      {/* Chart */}
      <div className="h-[200px] sm:h-[240px] md:h-[280px] relative">
        {/* Y-axis */}
        <div className="absolute inset-0 flex flex-col justify-between">
          {['$5M', '$4M', '$3M', '$2M', '$1M', '$100K'].map((label, i) => (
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
          className="absolute left-[64px] right-[12px] top-[25px] h-[167px] cursor-crosshair"
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const dayIndex = Math.floor((x / rect.width) * 30);
            if (dayIndex >= 0 && dayIndex < 30) {
              setHoveredPoint({
                x: (x / rect.width) * 100,
                y: 50,
                value: DAY_VALUES[dayIndex],
                day: MONTHS[dayIndex]
              });
            }
          }}
          onMouseLeave={() => setHoveredPoint(null)}
        >
          <svg className="size-full" viewBox="0 0 685 167" fill="none" preserveAspectRatio="none">
            <defs>
              <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#7F56D9" stopOpacity="0.08" />
                <stop offset="100%" stopColor="#7F56D9" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 120 L22 100 L45 110 L68 95 L91 105 L114 90 L137 100 L160 85 L183 95 L206 80 L229 90 L252 75 L275 85 L298 70 L321 80 L344 65 L367 75 L390 60 L413 70 L436 55 L459 65 L482 50 L505 60 L528 45 L551 55 L574 40 L597 50 L620 35 L643 45 L665 30 L685 40"
              fill="url(#chartGradient)"
            />
            <path
              d="M0 120 L22 100 L45 110 L68 95 L91 105 L114 90 L137 100 L160 85 L183 95 L206 80 L229 90 L252 75 L275 85 L298 70 L321 80 L344 65 L367 75 L390 60 L413 70 L436 55 L459 65 L482 50 L505 60 L528 45 L551 55 L574 40 L597 50 L620 35 L643 45 L665 30 L685 40"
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
              left: `calc(64px + (100% - 64px - 12px) * ${hoveredPoint.x / 100})`,
              top: '80px',
              transform: 'translate(-50%, -120%)'
            }}
          >
            <div className="text-center">
              <p className="font-['Inter',sans-serif] font-semibold text-[14px] leading-[20px] whitespace-nowrap">
                {hoveredPoint.value}
              </p>
              <p className="font-['Inter',sans-serif] font-normal text-[10px] leading-[12px] text-[#d0d5dd] whitespace-nowrap">
                Mar {hoveredPoint.day}, 2025
              </p>
            </div>
            <div className="absolute left-1/2 bottom-[-4px] -translate-x-1/2 w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[4px] border-t-[#13161b]" />
          </div>
        )}

        {/* Hover indicator dot */}
        {hoveredPoint && (
          <div
            className="absolute size-[8px] bg-[#0060F0] rounded-full border-2 border-white pointer-events-none z-10"
            style={{
              left: `calc(64px + (100% - 64px - 12px) * ${hoveredPoint.x / 100})`,
              top: '109px',
              transform: 'translate(-50%, -50%)'
            }}
          />
        )}

        {/* X-axis */}
        <div className="absolute bottom-0 left-[48px] right-[12px] flex justify-between">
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
