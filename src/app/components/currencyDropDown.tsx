import { Check, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { FlagIcon } from '@/styles/flagIcon';

interface Currency {
  code: string;
  flag?: string;
  name?: string;
}

interface CurrencyDropdownProps {
  currencies: Currency[];
  selectedCurrency: string;
  onSelect: (currency: string) => void;
  isOpen?: boolean;
}

const DEFAULT_CURRENCIES: Currency[] = [
  { code: 'USD', flag: '🇺🇸', name: 'US Dollar' },
  { code: 'EUR', flag: '🇪🇺', name: 'Euro' },
  { code: 'HKD', flag: '🇭🇰', name: 'Hong Kong Dollar' },
  { code: 'GBP', flag: '🇬🇧', name: 'British Pound' },
  { code: 'AED', flag: '🇦🇪', name: 'UAE Dirham' },
];

function CurrencyItem({ 
  currency, 
  isSelected, 
  onClick 
}: { 
  currency: Currency; 
  isSelected: boolean; 
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`
        w-full rounded-[20px] transition-colors
        ${isSelected ? 'bg-[#fafafa]' : 'bg-transparent hover:bg-[#fafafa]'}
      `}
    >
      <div className="flex items-center justify-between px-[8px] py-[4px] pl-[4px]">
        {/* Badge with Flag + Code */}
        <div className="bg-[#fafafa] border border-[#e9eaeb] rounded-full px-[8px] py-[2px] pl-[3px] flex items-center gap-[4px]">
          <FlagIcon countryCode={currency.code} size={16} />
          <span className="font-['Inter',sans-serif] font-medium text-[12px] leading-[18px] text-[#414651]">
            {currency.code}
          </span>
        </div>

        {/* Checkmark for selected */}
        {isSelected && (
          <Check className="size-[16px] text-[#0060F0]" strokeWidth={1.33} />
        )}
      </div>
    </button>
  );
}

export function CurrencyDropdown({ 
  currencies = DEFAULT_CURRENCIES,
  selectedCurrency,
  onSelect,
  isOpen = true 
}: CurrencyDropdownProps) {
  if (!isOpen) return null;

  return (
    <div className="bg-white rounded-[16px] shadow-[0px_0px_2px_0px_rgba(145,158,171,0.2),0px_12px_24px_0px_rgba(145,158,171,0.12)] p-[2px] flex flex-col gap-[2px] w-[120px]">
      {currencies.map((currency) => (
        <CurrencyItem
          key={currency.code}
          currency={currency}
          isSelected={selectedCurrency === currency.code}
          onClick={() => onSelect(currency.code)}
        />
      ))}
    </div>
  );
}

/** Reusable trigger button that shows CurrencyDropdown on hover. Use on every page next to cash balance amounts. */
export function CurrencyDropdownTrigger({
  buttonClassName = 'p-2 hover:bg-[#F5F5F5] rounded-xl transition-colors',
  iconClassName = 'w-5 h-5 text-[#717680]',
}: {
  buttonClassName?: string;
  iconClassName?: string;
} = {}) {
  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="relative inline-flex"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button className={buttonClassName} aria-haspopup="listbox" aria-expanded={isOpen}>
        <ChevronDown className={iconClassName} />
      </button>
      {isOpen && (
        <div className="absolute top-full right-0 mt-2 z-20">
          <CurrencyDropdown
            currencies={DEFAULT_CURRENCIES}
            selectedCurrency={selectedCurrency}
            onSelect={(currency) => {
              setSelectedCurrency(currency);
              setIsOpen(false);
            }}
            isOpen={true}
          />
        </div>
      )}
    </div>
  );
}

// Standalone demo component
export function CurrencyDropdownDemo() {
  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f5f5f5] p-[20px]">
      <div className="relative">
        {/* Trigger Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="bg-white border border-[#e9eaeb] rounded-[12px] px-[12px] py-[8px] flex items-center gap-[8px] hover:bg-[#fafafa] transition-colors"
        >
          <FlagIcon countryCode={selectedCurrency} size={20} />
          <span className="font-['Inter',sans-serif] font-medium text-[14px] leading-[20px] text-[#414651]">
            {selectedCurrency}
          </span>
          <svg 
            className={`size-[16px] text-[#717680] transition-transform ${isOpen ? 'rotate-180' : ''}`}
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {/* Dropdown */}
        {isOpen && (
          <div className="absolute top-[calc(100%+8px)] left-0 z-10">
            <CurrencyDropdown
              currencies={DEFAULT_CURRENCIES}
              selectedCurrency={selectedCurrency}
              onSelect={(currency) => {
                setSelectedCurrency(currency);
                setIsOpen(false);
              }}
              isOpen={isOpen}
            />
          </div>
        )}

        {/* Backdrop to close dropdown */}
        {isOpen && (
          <div 
            className="fixed inset-0 z-0" 
            onClick={() => setIsOpen(false)}
          />
        )}
      </div>
    </div>
  );
}
