import { useState } from 'react';
import { Outlet } from 'react-router';
import { Menu } from 'lucide-react';
import { Sidebar } from './components/Sidebar';

export function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#F5F5F5] overflow-hidden" style={{ fontFamily: 'Inter' }}>
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile header with menu button */}
        <div className="lg:hidden flex items-center gap-3 px-4 py-3 bg-white border-b border-[#E9EAEB] shrink-0">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-lg hover:bg-[#F5F5F5] transition-colors"
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6 text-[#181D27]" />
          </button>
          <h1 className="text-[16px] font-semibold text-[#181D27]">Builra</h1>
        </div>
        <Outlet />
      </div>
    </div>
  );
}
