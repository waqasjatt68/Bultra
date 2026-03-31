import { Header } from './Header';
import { TotalCashBalanceOneWeek } from './TotalCashBalanceOneWeek';
import { TopCurrencyBalances } from './TopCurrencyBalances';
import { TasksSection } from './TasksSection';
import { AccountsSection } from './AccountsSection';
import { TransfersSection } from './TransfersSection';
import { RecentTransactions } from './RecentTransactions';

export function OneWeekPage() {
  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-[1400px] mx-auto p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <Header />

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6">
          {/* Left Column - Total Cash Balance (1 Week View) */}
          <div className="md:col-span-8">
            <TotalCashBalanceOneWeek />
          </div>

          {/* Right Column - Top Currency Balances */}
          <div className="md:col-span-4 min-w-0">
            <TopCurrencyBalances />
          </div>

          {/* Tasks Section */}
          <div className="md:col-span-8">
            <TasksSection />
          </div>

          {/* Accounts Section */}
          <div className="md:col-span-4 min-w-0">
            <AccountsSection />
          </div>

          {/* Transfers Section - Full Width */}
          <div className="md:col-span-12">
            <TransfersSection />
          </div>

          {/* Recent Transactions - Full Width */}
          <div className="md:col-span-12">
            <RecentTransactions />
          </div>
        </div>
      </div>
    </div>
  );
}
