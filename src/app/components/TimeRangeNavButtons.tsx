import { useNavigate, useLocation } from 'react-router';

const ROUTES = [
  { label: '1 week', path: '/' },
  { label: '1 month', path: '/month' },
  { label: '6 months', path: '/months' },
  { label: '1 year', path: '/year' },
] as const;

export function TimeRangeNavButtons() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="bg-[#FAFAFA] rounded-xl p-1 flex gap-1 min-w-0 shrink-0">
      {ROUTES.map(({ label, path }) => {
        const isActive = location.pathname === path;
        return (
          <button
            key={path}
            onClick={() => navigate(path)}
            className={`px-2 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-[12px] font-medium transition-all whitespace-nowrap ${
              isActive
                ? 'text-[#414651] bg-white shadow-sm'
                : 'text-[#717680] hover:bg-white'
            }`}
            style={{ fontFamily: 'Inter' }}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
