import type { ReactElement } from 'react';

interface FlagIconProps {
  countryCode: string;
  size?: number;
}

export function FlagIcon({ countryCode, size = 16 }: FlagIconProps) {
  const flags: Record<string, ReactElement> = {
    'USD': (
      // US Flag
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <rect width="24" height="24" rx="12" fill="#B22234"/>
        <path d="M0 3H24V4.5H0V3Z" fill="white"/>
        <path d="M0 6H24V7.5H0V6Z" fill="white"/>
        <path d="M0 9H24V10.5H0V9Z" fill="white"/>
        <path d="M0 12H24V13.5H0V12Z" fill="white"/>
        <path d="M0 15H24V16.5H0V15Z" fill="white"/>
        <path d="M0 18H24V19.5H0V18Z" fill="white"/>
        <path d="M0 21H24V22.5H0V21Z" fill="white"/>
        <rect width="10" height="12" fill="#3C3B6E"/>
        <circle cx="2" cy="2" r="0.5" fill="white"/>
        <circle cx="4" cy="2" r="0.5" fill="white"/>
        <circle cx="6" cy="2" r="0.5" fill="white"/>
        <circle cx="8" cy="2" r="0.5" fill="white"/>
        <circle cx="2" cy="4" r="0.5" fill="white"/>
        <circle cx="4" cy="4" r="0.5" fill="white"/>
        <circle cx="6" cy="4" r="0.5" fill="white"/>
        <circle cx="8" cy="4" r="0.5" fill="white"/>
        <circle cx="2" cy="6" r="0.5" fill="white"/>
        <circle cx="4" cy="6" r="0.5" fill="white"/>
        <circle cx="6" cy="6" r="0.5" fill="white"/>
        <circle cx="8" cy="6" r="0.5" fill="white"/>
        <circle cx="2" cy="8" r="0.5" fill="white"/>
        <circle cx="4" cy="8" r="0.5" fill="white"/>
        <circle cx="6" cy="8" r="0.5" fill="white"/>
        <circle cx="8" cy="8" r="0.5" fill="white"/>
        <circle cx="2" cy="10" r="0.5" fill="white"/>
        <circle cx="4" cy="10" r="0.5" fill="white"/>
        <circle cx="6" cy="10" r="0.5" fill="white"/>
        <circle cx="8" cy="10" r="0.5" fill="white"/>
      </svg>
    ),
    'GBP': (
      // UK Flag
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <rect width="24" height="24" rx="12" fill="#012169"/>
        <path d="M0 0L24 24M24 0L0 24" stroke="white" strokeWidth="4"/>
        <path d="M0 0L24 24M24 0L0 24" stroke="#C8102E" strokeWidth="2"/>
        <path d="M12 0V24M0 12H24" stroke="white" strokeWidth="6"/>
        <path d="M12 0V24M0 12H24" stroke="#C8102E" strokeWidth="4"/>
      </svg>
    ),
    'EUR': (
      // EU Flag
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <rect width="24" height="24" rx="12" fill="#003399"/>
        <circle cx="12" cy="5" r="0.8" fill="#FFCC00"/>
        <circle cx="16.2" cy="6.5" r="0.8" fill="#FFCC00"/>
        <circle cx="18.5" cy="9.8" r="0.8" fill="#FFCC00"/>
        <circle cx="18.5" cy="14.2" r="0.8" fill="#FFCC00"/>
        <circle cx="16.2" cy="17.5" r="0.8" fill="#FFCC00"/>
        <circle cx="12" cy="19" r="0.8" fill="#FFCC00"/>
        <circle cx="7.8" cy="17.5" r="0.8" fill="#FFCC00"/>
        <circle cx="5.5" cy="14.2" r="0.8" fill="#FFCC00"/>
        <circle cx="5.5" cy="9.8" r="0.8" fill="#FFCC00"/>
        <circle cx="7.8" cy="6.5" r="0.8" fill="#FFCC00"/>
      </svg>
    ),
    'HKD': (
      // Hong Kong Flag
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <rect width="24" height="24" rx="12" fill="#DE2910"/>
        <path d="M12 8L13 11H16L13.5 13L14.5 16L12 14L9.5 16L10.5 13L8 11H11L12 8Z" fill="white"/>
        <circle cx="12" cy="12" r="1.5" fill="white"/>
        <path d="M12 6V7.5M12 16.5V18M6 12H7.5M16.5 12H18" stroke="white" strokeWidth="0.5"/>
      </svg>
    ),
    'AED': (
      // UAE Flag
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <rect width="24" height="24" rx="12" fill="#00732F"/>
        <rect y="8" width="24" height="8" fill="white"/>
        <rect y="16" width="24" height="8" fill="black"/>
        <rect width="7" height="24" fill="#FF0000"/>
      </svg>
    ),
    'INR': (
      // India Flag
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <rect width="24" height="24" rx="12" fill="#FF9933"/>
        <rect y="8" width="24" height="8" fill="white"/>
        <rect y="16" width="24" height="8" fill="#138808"/>
        <circle cx="12" cy="12" r="2.5" fill="none" stroke="#000088" strokeWidth="0.4"/>
      </svg>
    ),
  };

  return (
    <div className="flex items-center justify-center shrink-0" style={{ width: size, height: size }}>
      {flags[countryCode] || (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <rect width="24" height="24" rx="12" fill="#CCCCCC"/>
        </svg>
      )}
    </div>
  );
}
