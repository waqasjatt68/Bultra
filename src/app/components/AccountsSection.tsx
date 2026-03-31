import { Plus } from 'lucide-react';
import { FlagIcon } from '@/styles/flagIcon';

const accounts = [
  { name: 'USDT ACC', currency: 'USD', balance: '$4,949,618.63', rate: '$4,949,618.63' },
  { name: 'BTC Account', currency: 'GBP', balance: '£200,761.57', rate: '$200,761.57' },
  { name: 'External Agency', currency: 'EUR', balance: '€120,696.41', rate: '$120,696.41' },
];

export function AccountsSection() {
  return (
    <div className="bg-white rounded-[14px] sm:rounded-[16px] lg:rounded-[20px] p-3 sm:p-4 md:p-5 lg:p-6 min-w-0">
      <div className="flex items-center justify-between gap-3 mb-3 sm:mb-4">
        <h2 className="text-[13px] sm:text-[14px] font-semibold text-[#181D27] min-w-0" style={{ fontFamily: 'Inter' }}>
          Accounts
        </h2>
        <button className="text-[10px] font-medium text-[#014BBC] hover:underline shrink-0" style={{ fontFamily: 'Inter' }}>
          View all →
        </button>
      </div>

      <div className="space-y-2 sm:space-y-3">
        {accounts.map((account, index) => (
          <div
            key={index}
            className="p-3 sm:p-4 rounded-[10px] sm:rounded-xl border border-[#E9EAEB] hover:border-[#0D6EFF] transition-all cursor-pointer min-w-0 overflow-hidden"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-3 md:gap-4">
              <div className="flex items-start gap-2 sm:gap-3 min-w-0 flex-1">
                <div className="shrink-0">
                  <div className="bg-[#FAFAFA] border border-[#E9EAEB] rounded-full px-2 py-0.5 sm:py-1 flex items-center gap-1.5">
                    <FlagIcon countryCode={account.currency} size={14} />
                    <span className="text-[11px] sm:text-[12px] font-medium text-[#414651]" style={{ fontFamily: 'Inter' }}>
                      {account.currency}
                    </span>
                  </div>
                </div>
                <div className="min-w-0 flex-1 overflow-hidden">
                  <div className="text-[11px] sm:text-[12px] font-semibold text-[#181D27] mb-0.5 break-words" style={{ fontFamily: 'Inter' }}>
                    {account.name}
                  </div>
                  <div className="text-[9px] sm:text-[10px] text-[#535862] break-all" style={{ fontFamily: 'Inter' }}>
                    {account.rate}
                  </div>
                </div>
              </div>
              <div className="text-right shrink-0 sm:pl-0">
                <div className="text-[12px] sm:text-[13px] md:text-[14px] font-semibold text-[#181D27] break-all" style={{ fontFamily: 'Inter' }}>
                  {account.balance}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full mt-3 sm:mt-4 flex items-center justify-center gap-2 py-2 sm:py-2.5 rounded-lg border border-[#E9EAEB] hover:bg-[#FAFAFA] transition-colors">
        <Plus className="w-4 h-4 text-[#0D6EFF]" />
        <span className="text-[11px] sm:text-[12px] font-semibold text-[#014BBC]" style={{ fontFamily: 'Inter' }}>
          Create Account
        </span>
      </button>
    </div>
  );
}
