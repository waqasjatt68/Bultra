import { Download, ArrowLeftRight, Bell } from 'lucide-react';
import imgAvatar from 'figma:asset/6424b0d14893954b1bbf127484daab7d652e2e3f.png';

export function Header() {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 sm:mb-6">
      <div className="flex flex-wrap gap-2 sm:gap-3">
        <button
          className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg hover:bg-[#F5F5F5] transition-colors"
          style={{ fontFamily: 'Inter' }}
        >
          <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0D6EFF]" />
          <span className="text-[11px] sm:text-[12px] font-semibold text-[#014BBC]">Add Funds</span>
        </button>
        <button
          className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg hover:bg-[#F5F5F5] transition-colors"
          style={{ fontFamily: 'Inter' }}
        >
          <ArrowLeftRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0D6EFF]" />
          <span className="text-[11px] sm:text-[12px] font-semibold text-[#014BBC]">Create Transfer</span>
        </button>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <button className="p-2 rounded-xl hover:bg-[#F5F5F5] transition-colors">
          <Bell className="w-5 h-5 text-[#717680]" />
        </button>
        <div className="relative">
          <img
            src={imgAvatar}
            alt="User Avatar"
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover"
          />
          <div className="absolute bottom-0 right-0 w-[11px] h-[11px] bg-[#2E90FA] rounded-full border-2 border-white flex items-center justify-center">
            <svg width="5" height="5" viewBox="0 0 5 5" fill="none">
              <path
                d="M4.5 1.5L2 4L0.5 2.5"
                stroke="white"
                strokeWidth="0.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
