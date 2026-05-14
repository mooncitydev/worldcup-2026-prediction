import { Link, useLocation } from 'react-router-dom';
import { Trophy, Users, BarChart2, Star, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface LayoutProps {
  children: React.ReactNode;
  coins: number;
  predictionCount: number;
}

const NAV = [
  { to: '/', label: 'Home', icon: Trophy },
  { to: '/markets', label: 'Markets', icon: BarChart2 },
  { to: '/teams', label: 'Teams', icon: Users },
  { to: '/predictions', label: 'My picks', icon: Star },
];

export default function Layout({ children, coins, predictionCount }: LayoutProps) {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-bg)]">
      <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-zinc-950/80 backdrop-blur-xl backdrop-saturate-150 supports-[backdrop-filter]:bg-zinc-950/65">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="flex items-center gap-2 font-semibold text-[var(--color-fg)] text-[15px] tracking-tight shrink-0"
          >
            <span className="text-lg leading-none opacity-90">⚽</span>
            <span>
              WC2026 <span className="text-[var(--color-gold)]">Predict</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1 rounded-full bg-white/[0.04] p-1 border border-white/[0.06]">
            {NAV.map(({ to, label, icon: Icon }) => {
              const active = pathname === to || (to !== '/' && pathname.startsWith(to));
              return (
                <Link
                  key={to}
                  to={to}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-colors ${
                    active
                      ? 'bg-white/[0.1] text-[var(--color-fg)] shadow-sm'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  <Icon size={14} strokeWidth={2} className={active ? 'text-[var(--color-gold)]' : 'opacity-70'} />
                  {label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              to="/predictions"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] font-medium border border-white/[0.08] bg-[var(--color-surface)] text-[var(--color-gold)] hover:bg-[var(--color-surface2)] transition-colors"
            >
              <span aria-hidden>🪙</span>
              <span>{coins.toLocaleString()}</span>
              {predictionCount > 0 && (
                <span className="text-zinc-500 font-normal text-[12px] hidden sm:inline">
                  · {predictionCount} picks
                </span>
              )}
            </Link>
            <button
              type="button"
              className="md:hidden p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.06]"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-white/[0.06] px-4 py-3 flex flex-col gap-0.5 bg-[var(--color-bg)]">
            {NAV.map(({ to, label, icon: Icon }) => {
              const active = pathname === to || (to !== '/' && pathname.startsWith(to));
              return (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium ${
                    active ? 'bg-white/[0.08] text-[var(--color-gold)]' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <Icon size={16} strokeWidth={2} />
                  {label}
                </Link>
              );
            })}
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-white/[0.06] py-8 text-center text-[12px] text-zinc-500">
        WC2026 Predict — entertainment only · Opening match June 11, 2026
      </footer>
    </div>
  );
}
