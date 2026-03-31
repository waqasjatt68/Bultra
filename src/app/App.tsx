import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { TotalCashBalance } from './components/TotalCashBalance';
import { TopCurrencyBalances } from './components/TopCurrencyBalances';
import { TasksSection } from './components/TasksSection';
import { AccountsSection } from './components/AccountsSection';
import { TransfersSection } from './components/TransfersSection';
import { RecentTransactions } from './components/RecentTransactions';


export default function App() {
  return (
    <div className="flex h-screen bg-[#F5F5F5]" style={{ fontFamily: 'Inter' }}>
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-[1400px] mx-auto p-8">
          {/* Header */}
          <Header />

          {/* Main Grid Layout */}
          <div className="grid grid-cols-12 gap-6">
            {/* Left Column - Total Cash Balance */}
            <div className="col-span-8">
              <TotalCashBalance />
            </div>

            {/* Right Column - Top Currency Balances */}
            <div className="col-span-4">
              <TopCurrencyBalances />
            </div>

            {/* Tasks Section */}
            <div className="col-span-8">
              <TasksSection />
            </div>

            {/* Accounts Section */}
            <div className="col-span-4">
              <AccountsSection />
            </div>

            {/* Transfers Section - Full Width */}
            <div className="col-span-12">
              <TransfersSection />
            </div>

            {/* Recent Transactions - Full Width */}
            <div className="col-span-12">
              <RecentTransactions />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
