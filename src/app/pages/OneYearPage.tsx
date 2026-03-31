import { Header } from '../components/Header';
import { CashBalanceChartYearly } from '../components/oneYearPage';
import { TopCurrencyBalances } from '../components/TopCurrencyBalances';
import { TasksSection } from '../components/TasksSection';
import { AccountsSection } from '../components/AccountsSection';
import { TransfersSection } from '../components/TransfersSection';
import { RecentTransactions } from '../components/RecentTransactions';

export function OneYearPage() {
  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-[1400px] mx-auto p-4 sm:p-6 lg:p-8">
        <Header />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6">
          <div className="md:col-span-8">
            <CashBalanceChartYearly />
          </div>

          <div className="md:col-span-4 min-w-0">
            <TopCurrencyBalances />
          </div>

          <div className="md:col-span-8">
            <TasksSection />
          </div>

          <div className="md:col-span-4 min-w-0">
            <AccountsSection />
          </div>

          <div className="md:col-span-12">
            <TransfersSection />
          </div>

          <div className="md:col-span-12">
            <RecentTransactions />
          </div>
        </div>
      </div>
    </div>
  );
}
