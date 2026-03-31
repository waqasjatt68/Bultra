import { Plus } from 'lucide-react';
import { FlagIcon } from '@/styles/flagIcon';

const currencies = [
  { code: 'USD', amount: '$5,985,635.63', amountAlt: '$5,985,635.63' },
  { code: 'GBP', amount: '£200,765.97', amountAlt: '$200,765.97' },
  { code: 'EUR', amount: '€120,696.41', amountAlt: '$120,696.41' },
  { code: 'INR', amount: 'HKD 293,063.95', amountAlt: 'HKD 293,063.95' },
];

export function TopCurrencyBalances() {
  return (
    <div className="bg-white rounded-[16px] sm:rounded-[20px] p-4 sm:p-6 min-w-0">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-[14px] font-semibold text-[#181D27]" style={{ fontFamily: 'Inter' }}>
          Top currency balances
        </h2>
        <button className="text-[10px] font-medium text-[#014BBC] hover:underline" style={{ fontFamily: 'Inter' }}>
          View all
        </button>
      </div>

      <div className="space-y-2">
        {currencies.map((currency, index) => (
          <div key={index} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-3 p-3 sm:p-4 rounded-xl border border-[#E9EAEB] hover:border-[#0D6EFF] transition-all cursor-pointer min-w-0">
            <div className="flex items-center gap-2 shrink-0">
              <div className="bg-[#FAFAFA] border border-[#E9EAEB] rounded-full px-2 py-1 flex items-center gap-1.5">
                <FlagIcon countryCode={currency.code} size={16} />
                <span className="text-[12px] font-medium text-[#414651]" style={{ fontFamily: 'Inter' }}>
                  {currency.code}
                </span>
              </div>
            </div>
            <div className="text-left sm:text-right min-w-0 break-all sm:break-normal">
              <div className="text-[12px] sm:text-[14px] font-semibold text-[#181D27]" style={{ fontFamily: 'Inter' }}>
                {currency.amount}
              </div>
              <div className="text-[10px] font-medium text-[#535862]" style={{ fontFamily: 'Inter' }}>
                {currency.amountAlt}
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full mt-4 flex items-center justify-center gap-2 py-2.5 rounded-lg border border-[#E9EAEB] hover:bg-[#FAFAFA] transition-colors">
        <Plus className="w-4 h-4 text-[#0D6EFF]" />
        <span className="text-[12px] font-semibold text-[#014BBC]" style={{ fontFamily: 'Inter' }}>
          Create Account
        </span>
      </button>
    </div>
  );
}
