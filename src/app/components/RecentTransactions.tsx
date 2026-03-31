import { ArrowUpRight, CheckCircle2, Clock, XCircle } from 'lucide-react';
import { FlagIcon } from '@/styles/flagIcon';

const transactions = [
  {
    initials: 'NO',
    name: 'Nadine Okeal Corp',
    id: 'C-4328',
    account: 'Company Spendings',
    accountId: 'GBP',
    type: 'Outgoing',
    amount: '$2,000',
    status: 'Completed',
    statusColor: 'text-[#079455] bg-[#ECFDF3]',
  },
  {
    initials: 'OR',
    name: 'Arlene McCoy',
    id: 'C-4328 SK393292',
    account: 'Company Spendings',
    accountId: 'USD',
    type: 'Outgoing',
    amount: '$2,000',
    status: 'Completed',
    statusColor: 'text-[#079455] bg-[#ECFDF3]',
  },
  {
    initials: 'NO',
    name: 'Nadine Okeal Corp',
    id: 'C-4328',
    account: 'Company Spendings',
    accountId: 'AED',
    type: 'Outgoing',
    amount: '$2,000',
    status: 'Completed',
    statusColor: 'text-[#079455] bg-[#ECFDF3]',
  },
  {
    initials: 'NO',
    name: 'Nadine Okeal Corp',
    id: 'C-4328',
    account: 'Company Spendings',
    accountId: 'USD',
    type: 'Outgoing',
    amount: '$2,000',
    status: 'Declined',
    statusColor: 'text-[#D92D20] bg-[#FEF3F2]',
  },
  {
    initials: 'SN',
    name: 'Savannah Nguyen',
    id: 'C-4328',
    account: 'Company Spendings',
    accountId: 'INR',
    type: 'Outgoing',
    amount: '$2,000',
    status: 'Completed',
    statusColor: 'text-[#079455] bg-[#ECFDF3]',
  },
  {
    initials: 'CF',
    name: 'Cody Fisher',
    id: 'C-4328',
    account: 'Company Spendings',
    accountId: 'USD',
    type: 'Outgoing',
    amount: '$2,000',
    status: 'Completed',
    statusColor: 'text-[#079455] bg-[#ECFDF3]',
  },
  {
    initials: 'AF',
    name: 'Albert Flores',
    id: 'C-4328',
    account: 'Company Spendings',
    accountId: 'EUR',
    type: 'Outgoing',
    amount: '$2,000',
    status: 'Completed',
    statusColor: 'text-[#079455] bg-[#ECFDF3]',
  },
  {
    initials: 'FM',
    name: 'Floyd Miles',
    id: 'C-4328 SK393292',
    account: 'Company Spendings',
    accountId: 'USD',
    type: 'Outgoing',
    amount: '$2,000',
    status: 'Completed',
    statusColor: 'text-[#079455] bg-[#ECFDF3]',
  },
  {
    initials: 'GH',
    name: 'Guy Hawkins',
    id: 'C-4328 SK393292',
    account: 'Company Spendings',
    accountId: 'EUR',
    type: 'Outgoing',
    amount: '$2,000',
    status: 'Completed',
    statusColor: 'text-[#079455] bg-[#ECFDF3]',
  },
];

export function RecentTransactions() {
  return (
    <div className="bg-white rounded-[16px] sm:rounded-[20px] p-4 sm:p-6 overflow-x-auto">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-[14px] font-semibold text-[#181D27]" style={{ fontFamily: 'Inter' }}>
          Recent Transactions
        </h2>
        <button className="text-[10px] font-medium text-[#014BBC] hover:underline" style={{ fontFamily: 'Inter' }}>
          View all →
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px]">
          <thead>
            <tr className="border-b border-[#E9EAEB]">
              <th className="text-left py-3 px-2 text-[10px] font-medium text-[#535862]" style={{ fontFamily: 'Inter' }}>
                Transfer to
              </th>
              <th className="text-left py-3 px-2 text-[10px] font-medium text-[#535862]" style={{ fontFamily: 'Inter' }}>
                Account
              </th>
              <th className="text-left py-3 px-2 text-[10px] font-medium text-[#535862]" style={{ fontFamily: 'Inter' }}>
                Transfer type
              </th>
              <th className="text-right py-3 px-2 text-[10px] font-medium text-[#535862]" style={{ fontFamily: 'Inter' }}>
                Amount
              </th>
              <th className="text-center py-3 px-2 text-[10px] font-medium text-[#535862]" style={{ fontFamily: 'Inter' }}>
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction, index) => (
              <tr key={index} className="border-b border-[#F5F5F5] hover:bg-[#FAFAFA] transition-colors">
                <td className="py-3 px-2">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-[#FAFAFA] border border-[#E9EAEB] rounded-full flex items-center justify-center">
                      <span className="text-[10px] font-semibold text-[#181D27]" style={{ fontFamily: 'Inter' }}>
                        {transaction.initials}
                      </span>
                    </div>
                    <div>
                      <div className="text-[12px] font-medium text-[#181D27]" style={{ fontFamily: 'Inter' }}>
                        {transaction.name}
                      </div>
                      <div className="text-[10px] text-[#535862]" style={{ fontFamily: 'Inter' }}>
                        {transaction.id}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-2">
                  <div>
                    <div className="text-[12px] font-medium text-[#181D27]" style={{ fontFamily: 'Inter' }}>
                      {transaction.account}
                    </div>
                    <div className="bg-[#FAFAFA] border border-[#E9EAEB] rounded-full px-2 py-1 flex items-center gap-1.5 w-fit">
                      <FlagIcon countryCode={transaction.accountId} size={16} />
                      <span className="text-[12px] font-medium text-[#414651]" style={{ fontFamily: 'Inter' }}>
                        {transaction.accountId}
                      </span>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-2">
                  <div className="flex items-center gap-1">
                    <ArrowUpRight className="w-3 h-3 text-[#D92D20]" />
                    <span className="text-[12px] font-medium text-[#181D27]" style={{ fontFamily: 'Inter' }}>
                      {transaction.type}
                    </span>
                  </div>
                </td>
                <td className="py-3 px-2 text-right">
                  <span className="text-[12px] font-semibold text-[#181D27]" style={{ fontFamily: 'Inter' }}>
                    {transaction.amount}
                  </span>
                </td>
                <td className="py-3 px-2">
                  <div className="flex justify-center">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-[10px] font-medium ${transaction.statusColor}`}
                      style={{ fontFamily: 'Inter' }}
                    >
                      {transaction.status === 'Completed' && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" strokeWidth={2} />}
                      {transaction.status === 'Pending' && <Clock className="w-3.5 h-3.5 shrink-0" strokeWidth={2} />}
                      {transaction.status === 'Declined' && <XCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={2} />}
                      {transaction.status}
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
