import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Plus, ArrowRight } from 'lucide-react';
import { MoneyInPopup } from './moneyInPopUp';
import { MoneyOutPopup } from './moneyOutPopUp';

const barData = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  moneyIn: Math.random() * 15000 + 5000,
  moneyOut: Math.random() * 10000 + 3000,
}));

const donutData1 = [
  { name: 'Sales', value: 56.5, color: '#0060F0' },
  { name: 'Europe', value: 43.8, color: '#7CD4FD' },
  { name: 'Accounts', value: 11.8, color: '#E478FA' },
];

const donutData2 = [
  { name: 'Payroll', value: 28.5, color: '#0060F0' },
  { name: 'External Agency', value: 30.4, color: '#7CD4FD' },
  { name: 'Marketing', value: 16.3, color: '#E478FA' },
];

export function TransfersSection() {
  const [isMoneyInPopupOpen, setIsMoneyInPopupOpen] = useState(false);
  const [isMoneyOutPopupOpen, setIsMoneyOutPopupOpen] = useState(false);

  return (
    <div className="bg-white rounded-[16px] sm:rounded-[20px] p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 sm:mb-6">
        <h2 className="text-[14px] font-semibold text-[#181D27]" style={{ fontFamily: 'Inter' }}>
          Transfers
        </h2>
        <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[#E9EAEB] hover:bg-[#FAFAFA] transition-colors">
          <Plus className="w-4 h-4 text-[#0D6EFF]" />
          <span className="text-[12px] font-semibold text-[#014BBC]" style={{ fontFamily: 'Inter' }}>
            Create Transfer
          </span>
        </button>
      </div>

      {/* Top row: Outgoing, Dual Money out, Number of beneficiaries */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mb-4 sm:mb-6">
        <div className="p-3 sm:p-4 rounded-xl border border-[#E9EAEB] flex items-center justify-between hover:border-[#0D6EFF] transition-all cursor-pointer">
          <div className="min-w-0">
            <div className="text-[11px] sm:text-[12px] font-medium text-[#535862] mb-1 truncate" style={{ fontFamily: 'Inter' }}>
              Outgoing transfers for
            </div>
            <div className="text-[16px] sm:text-[18px] font-semibold text-[#181D27]" style={{ fontFamily: 'Inter' }}>
              $523,510.00
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-[#717680] shrink-0" />
        </div>
        <div className="p-3 sm:p-4 rounded-xl border border-[#E9EAEB] flex items-center justify-between hover:border-[#0D6EFF] transition-all cursor-pointer">
          <div className="min-w-0">
            <div className="text-[11px] sm:text-[12px] font-medium text-[#535862] mb-1 truncate" style={{ fontFamily: 'Inter' }}>
              Dual Money out Last 30 days
            </div>
            <div className="text-[16px] sm:text-[18px] font-semibold text-[#181D27]" style={{ fontFamily: 'Inter' }}>
              $200,751.57
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-[#717680] shrink-0" />
        </div>
        <div className="p-3 sm:p-4 rounded-xl border border-[#E9EAEB] flex items-center justify-between hover:border-[#0D6EFF] transition-all cursor-pointer">
          <div className="min-w-0">
            <div className="text-[11px] sm:text-[12px] font-medium text-[#535862] mb-1 truncate" style={{ fontFamily: 'Inter' }}>
              Number of beneficiaries
            </div>
            <div className="text-[16px] sm:text-[18px] font-semibold text-[#181D27]" style={{ fontFamily: 'Inter' }}>
              9
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-[#717680] shrink-0" />
        </div>
      </div>

      {/* Monthly Cash Flow Bar Chart */}
      <div className="mb-4 sm:mb-6 p-3 sm:p-4 rounded-xl border border-[#E9EAEB] hover:border-[#0D6EFF] transition-all cursor-pointer">
        <div className="mb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="text-[12px] font-medium text-[#535862] mb-1" style={{ fontFamily: 'Inter' }}>
              Monthly Cash Flow
            </div>
            <div className="text-[18px] font-semibold text-[#181D27]" style={{ fontFamily: 'Inter' }}>
              $37,402,710.52
            </div>
            <div className="text-[10px] text-[#535862]" style={{ fontFamily: 'Inter' }}>
              $150
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#0060F0] rounded-full"></div>
              <span className="text-[10px] text-[#535862]" style={{ fontFamily: 'Inter' }}>
                Money in
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#E478FA] rounded-full"></div>
              <span className="text-[10px] text-[#535862]" style={{ fontFamily: 'Inter' }}>
                Money out
              </span>
            </div>
          </div>
        </div>
        <div className="h-[140px] sm:h-[160px] md:h-[180px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData}>
              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#535862', fontSize: 10, fontFamily: 'Inter' }}
                interval={2}
              />
              <YAxis hide />
              <Bar dataKey="moneyIn" fill="#0060F0" radius={[4, 4, 0, 0]} />
              <Bar dataKey="moneyOut" fill="#E478FA" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Donut Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Total money in */}
        <div
          className="relative"
          onMouseEnter={() => setIsMoneyInPopupOpen(true)}
          onMouseLeave={() => setIsMoneyInPopupOpen(false)}
        >
          <div className="p-3 sm:p-4 rounded-xl border border-[#E9EAEB] hover:border-[#0D6EFF] transition-all cursor-pointer">
          <div className="mb-3">
            <div className="text-[11px] sm:text-[12px] font-medium text-[#535862] mb-1" style={{ fontFamily: 'Inter' }}>
              Total money in last 30 days
            </div>
            <div className="text-[18px] font-semibold text-[#181D27]" style={{ fontFamily: 'Inter' }}>
              $23,532,352.33
            </div>
          </div>
          <div className="relative h-[180px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={donutData1}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={0}
                  dataKey="value"
                >
                  {donutData1.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 space-y-1">
            {donutData1.map((item, index) => (
              <div key={index} className="flex items-center justify-between text-[10px]" style={{ fontFamily: 'Inter' }}>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-[#535862]">{item.name}</span>
                </div>
                <span className="text-[#181D27] font-medium">{item.value}%</span>
              </div>
            ))}
          </div>
          </div>
          {isMoneyInPopupOpen && (
            <MoneyInPopup
              isOpen={isMoneyInPopupOpen}
              onClose={() => setIsMoneyInPopupOpen(false)}
              asDropdown
            />
          )}
        </div>

        {/* Total money out */}
        <div
          className="relative"
          onMouseEnter={() => setIsMoneyOutPopupOpen(true)}
          onMouseLeave={() => setIsMoneyOutPopupOpen(false)}
        >
          <div className="p-3 sm:p-4 rounded-xl border border-[#E9EAEB] hover:border-[#0D6EFF] transition-all cursor-pointer">
          <div className="mb-3">
            <div className="text-[11px] sm:text-[12px] font-medium text-[#535862] mb-1" style={{ fontFamily: 'Inter' }}>
              Total money out last 30 days
            </div>
            <div className="text-[18px] font-semibold text-[#181D27]" style={{ fontFamily: 'Inter' }}>
              $19,870,358.63
            </div>
          </div>
          <div className="relative h-[180px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={donutData2}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={0}
                  dataKey="value"
                >
                  {donutData2.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 space-y-1">
            {donutData2.map((item, index) => (
              <div key={index} className="flex items-center justify-between text-[10px]" style={{ fontFamily: 'Inter' }}>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-[#535862]">{item.name}</span>
                </div>
                <span className="text-[#181D27] font-medium">{item.value}%</span>
              </div>
            ))}
          </div>
          </div>
          {isMoneyOutPopupOpen && (
            <MoneyOutPopup
              isOpen={isMoneyOutPopupOpen}
              onClose={() => setIsMoneyOutPopupOpen(false)}
              asDropdown
            />
          )}
        </div>
      </div>

    </div>
  );
}
