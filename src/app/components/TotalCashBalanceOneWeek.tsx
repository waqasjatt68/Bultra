import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from 'recharts';
import { TrendingUp } from 'lucide-react';
import { CurrencyDropdownTrigger } from './currencyDropDown';
import { TimeRangeNavButtons } from './TimeRangeNavButtons';
import { MoreOptionsWithDatePicker } from './MoreOptionsWithDatePicker';

const data = [
  { day: '19', value: 100000 },
  { day: '20', value: 120000 },
  { day: '21', value: 135000 },
  { day: '22', value: 155000 },
  { day: '23', value: 180000 },
  { day: '24', value: 210000 },
  { day: '25', value: 230635 },
];

function formatValue(value: number) {
  if (value >= 1000000) return `$${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `$${(value / 1000).toFixed(0)}K`;
  return `$${value.toLocaleString()}`;
}

const ChartTooltipWeek = ({ active, payload }: { active?: boolean; payload?: { payload: { day: string; value: number } }[] }) => {
  if (!active || !payload?.length) return null;
  const { day, value } = payload[0].payload;
  return (
    <div className="bg-[#13161b] text-white rounded-[8px] px-[12px] py-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.4)] pointer-events-none">
      <p className="font-semibold text-[14px] leading-[20px] whitespace-nowrap" style={{ fontFamily: 'Inter' }}>
        {formatValue(value)}
      </p>
      <p className="font-normal text-[10px] leading-[12px] text-[#d0d5dd] whitespace-nowrap" style={{ fontFamily: 'Inter' }}>
        Mar {day}, 2025
      </p>
    </div>
  );
};

export function TotalCashBalanceOneWeek() {
  return (
    <div className="bg-white rounded-[16px] sm:rounded-[20px] p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <h2 className="text-[14px] font-semibold text-[#181D27]" style={{ fontFamily: 'Inter' }}>
          Total Cash Balance
        </h2>
        <div className="flex items-center gap-2">
          <TimeRangeNavButtons />
          <MoreOptionsWithDatePicker />
        </div>
      </div>

      <div className="flex items-center gap-2 mb-1">
        <h1 className="text-[24px] font-semibold text-[#181D27]" style={{ fontFamily: 'Inter' }}>
          $230,635<span className="text-[#717680]">.00</span>
        </h1>
        <CurrencyDropdownTrigger />
      </div>

      <div className="flex items-center gap-2 mb-6">
        <div className="flex items-center gap-1 bg-[#ECFDF3] px-2 py-0.5 rounded">
          <TrendingUp className="w-3 h-3 text-[#17B26A]" />
          <span className="text-[10px] font-medium text-[#079455]" style={{ fontFamily: 'Inter' }}>
            3.6%
          </span>
        </div>
        <span className="text-[12px] font-medium text-[#535862]" style={{ fontFamily: 'Inter' }}>
          past week
        </span>
      </div>

      <div className="h-[200px] sm:h-[240px] md:h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <defs>
              <linearGradient id="colorValue1Week" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0060F0" stopOpacity={0.1} />
                <stop offset="95%" stopColor="#0060F0" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="0" stroke="#F5F5F5" vertical={false} />
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#535862', fontSize: 12, fontFamily: 'Inter' }}
              dy={10}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#535862', fontSize: 12, fontFamily: 'Inter' }}
              tickFormatter={(value) => {
                if (value >= 1000000) return `$${(value / 1000000).toFixed(1)}M`;
                if (value >= 1000) return `$${(value / 1000).toFixed(0)}K`;
                return `$${value}`;
              }}
              dx={-10}
            />
            <Tooltip content={<ChartTooltipWeek />} cursor={{ stroke: '#0060F0', strokeWidth: 1, strokeDasharray: '4 4' }} />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#0060F0"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, fill: '#0060F0', stroke: 'white', strokeWidth: 2 }}
              fill="url(#colorValue1Week)"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
