import { Home, DollarSign, Wallet, ArrowLeftRight, Link2, Coins, FileText, Settings, X } from 'lucide-react';

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export function Sidebar({ isOpen = true, onClose }: SidebarProps) {
  const menuItems = [
    { icon: Home, label: 'Dashboard', active: true },
    { icon: Wallet, label: 'Fiat Accounts', active: false },
    { icon: Coins, label: 'My Digital Assets', active: false },
    { icon: ArrowLeftRight, label: 'Transfer', active: false },
    { icon: Link2, label: 'Payment Link', active: false },
    { icon: Coins, label: 'Coins', active: false },
    { icon: FileText, label: 'Statement', active: false },
    { icon: Settings, label: 'Settings', active: false },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {onClose && (
        <div
          className={`fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-50
          w-[220px] md:w-[260px] h-screen bg-[#181D27] flex flex-col py-6
          transform transition-transform duration-300 ease-in-out
          ${onClose ? (isOpen ? 'translate-x-0' : '-translate-x-full') : ''} lg:translate-x-0
        `}
      >
      {/* Logo + Close button */}
      <div className="px-6 mb-8 flex items-center justify-between">
        <h1 className="text-white font-semibold text-[18px] md:text-[20px]" style={{ fontFamily: 'Inter' }}>
          Bultra
        </h1>
        {onClose && (
          <button
            onClick={onClose}
            className="lg:hidden p-2 rounded-lg text-[#717680] hover:text-white hover:bg-[#2D323E] transition-colors"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Menu Items */}
      <nav className="flex-1 px-3">
        <ul className="space-y-1">
          {menuItems.map((item, index) => (
            <li key={index}>
              <button
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                  item.active
                    ? 'bg-[#2D323E] text-white'
                    : 'text-[#717680] hover:bg-[#2D323E] hover:text-white'
                }`}
                style={{ fontFamily: 'Inter' }}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-[14px] font-medium">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Help Center */}
      <div className="px-6 mt-auto">
        <button
          className="flex items-center gap-3 text-[#717680] hover:text-white transition-colors"
          style={{ fontFamily: 'Inter' }}
        >
          <div className="w-5 h-5 flex items-center justify-center">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" />
              <path d="M10 14V14.01M10 11V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <span className="text-[14px] font-medium">Help Center</span>
        </button>
      </div>
    </aside>
    </>
  );
}
