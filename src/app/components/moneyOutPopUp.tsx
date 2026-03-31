import { ChevronDown } from 'lucide-react';

interface MoneyOutPopupProps {
  isOpen: boolean;
  onClose: () => void;
  /** When true, renders as dropdown (no overlay) - closes when mouse leaves the box */
  asDropdown?: boolean;
}

const LEGEND_DATA_COL1 = [
  { label: '56.5% Sales', color: '#0060F0' },
  { label: '43.8% Europe', color: '#0D6EFF' },
  { label: '3.6% BTC Account', color: '#3385FF' },
  { label: '2.6% USDT Account', color: '#4D94FF' },
  { label: '1.6% AVAX Account', color: '#66A3FF' },
  { label: '1.6% ETH Account', color: '#7FB2FF' },
  { label: '1.6% USDC Account', color: '#99C2FF' },
  { label: '1.6% BNB Account', color: '#B2D1FF' },
  { label: '11.6% XRP Account', color: '#0060F0' },
  { label: '1.6% PEPE Account', color: '#CCE0FF' },
];

const LEGEND_DATA_COL2 = [
  { label: '1.6% SOL Account', color: '#3385FF' },
  { label: '1.6% FDUSD Account', color: '#4D94FF' },
  { label: '1.6% USD1 Account', color: '#66A3FF' },
  { label: '1.6% DOGE Account', color: '#7FB2FF' },
  { label: '1.6% SUI Account', color: '#99C2FF' },
  { label: '1.6% ADA Account', color: '#B2D1FF' },
  { label: '1.6% LINK Account', color: '#0060F0' },
  { label: '1.6% TRX Account', color: '#CCE0FF' },
  { label: '1.6% ENA Account', color: '#3385FF' },
  { label: '1.6% BREV Account', color: '#4D94FF' },
];

function LegendDot({ color }: { color: string }) {
  return (
    <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: color }} />
  );
}

function LegendItem({ label, color }: { label: string; color: string }) {
  return (
    <div className="flex gap-2 items-center w-full">
      <LegendDot color={color} />
      <span className="font-inter text-[10px] leading-3 font-medium text-[#535862]">
        {label}
      </span>
    </div>
  );
}

export function MoneyOutPopup({ isOpen, onClose, asDropdown }: MoneyOutPopupProps) {
  if (!isOpen) return null;

  const content = (
      <div 
        className="bg-white rounded-xl p-3 border border-[#e9eaeb] w-[calc(100vw-2rem)] max-w-[540px] shadow-xl"
        onClick={(e) => asDropdown && e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex flex-col gap-0.5 mb-3">
          <p className="font-inter text-xs leading-[18px] font-medium text-[#181d27]">
            Total money in for last 30 days
          </p>
          <p className="font-inter text-lg leading-7 font-semibold text-[#181d27]">
            $19,870,358.63
          </p>
        </div>

        {/* Pie Chart and Legends */}
        <div className="flex gap-4 items-start">
          {/* Pie Chart - Using CSS conic-gradient for perfect rendering */}
          <div className="relative shrink-0 w-[193px] h-[193px]">
            {/* Outer circle with proper gradient */}
            <div 
              className="absolute inset-0 rounded-full"
              style={{
                background: 'conic-gradient(' +
                  '#0060F0 0deg 203.4deg, ' +      // 56.5% Sales
                  '#0D6EFF 203.4deg 361.08deg, ' + // 43.8% Europe
                  '#3385FF 361.08deg 374.04deg, ' + // 3.6% BTC
                  '#4D94FF 374.04deg 383.4deg, ' +  // 2.6% USDT
                  '#66A3FF 383.4deg 389.16deg, ' +  // 1.6% AVAX
                  '#7FB2FF 389.16deg 394.92deg, ' + // 1.6% ETH
                  '#99C2FF 394.92deg 400.68deg, ' + // 1.6% USDC
                  '#B2D1FF 400.68deg 406.44deg, ' + // 1.6% BNB
                  '#0060F0 406.44deg 448.2deg, ' +  // 11.6% XRP
                  '#CCE0FF 448.2deg 453.96deg, ' +  // 1.6% PEPE
                  '#3385FF 453.96deg 459.72deg, ' + // 1.6% SOL
                  '#4D94FF 459.72deg 465.48deg, ' + // 1.6% FDUSD
                  '#66A3FF 465.48deg 471.24deg, ' + // 1.6% USD1
                  '#7FB2FF 471.24deg 477deg, ' +    // 1.6% DOGE
                  '#99C2FF 477deg 482.76deg, ' +     // 1.6% SUI
                  '#B2D1FF 482.76deg 488.52deg, ' +  // 1.6% ADA
                  '#0060F0 488.52deg 494.28deg, ' +  // 1.6% LINK
                  '#CCE0FF 494.28deg 500.04deg, ' +  // 1.6% TRX
                  '#3385FF 500.04deg 505.8deg, ' +   // 1.6% ENA
                  '#4D94FF 505.8deg 511.56deg' +     // 1.6% BREV
                ')'
              }}
            />
            
            {/* Inner white circle for donut hole */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[120px] h-[120px] bg-white rounded-full shadow-inner" />
            
            {/* Optional: Add a subtle inner border */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[120px] h-[120px] rounded-full border border-gray-100" />
          </div>

          {/* Legends */}
          <div className="flex-1 flex flex-col gap-2">
            <div className="flex gap-4">
              {/* Column 1 */}
              <div className="flex flex-col gap-1 w-[144px]">
                {LEGEND_DATA_COL1.map((item, index) => (
                  <LegendItem key={index} label={item.label} color={item.color} />
                ))}
              </div>

              {/* Column 2 */}
              <div className="flex flex-col gap-1 w-[144px]">
                {LEGEND_DATA_COL2.map((item, index) => (
                  <LegendItem key={index} label={item.label} color={item.color} />
                ))}
              </div>
            </div>

            {/* View All Button */}
            <button className="flex items-center justify-center gap-0.5 rounded-full py-1 px-2 hover:bg-gray-50 transition-colors self-start mt-1">
              <span className="font-inter text-[10px] leading-3 font-medium text-[#535862]">
                View all
              </span>
              <ChevronDown className="w-3 h-3 text-[#717680]" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
  );

  if (asDropdown) {
    return (
      <div className="absolute bottom-full left-0 pb-2 z-50 w-[calc(100vw-2rem)] max-w-[540px] sm:w-[540px]">
        {content}
      </div>
    );
  }

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" 
      onClick={onClose}
    >
      <div onClick={(e) => e.stopPropagation()}>
        {content}
      </div>
    </div>
  );
}