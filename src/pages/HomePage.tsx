import { Link } from 'react-router-dom';
import { ArrowRight, BarChart2, Star, Globe } from 'lucide-react';
import CountdownTimer from '../components/CountdownTimer';
import { FAVORITES, TEAMS } from '../data/teams';
import type { Prediction } from '../types';

interface HomePageProps {
  predictions: Prediction[];
}

export default function HomePage({ predictions }: HomePageProps) {
  const totalPredicted = predictions.reduce((s, p) => s + p.amount, 0);

  return (
    <div>
      {/* Hero image */}
      <div className="max-w-6xl mx-auto px-4 pt-5 pb-0">
        <div className="relative overflow-hidden rounded-2xl ring-1 ring-white/[0.08] shadow-[0_24px_80px_-16px_rgba(0,0,0,0.75)]">
          <div className="relative aspect-[16/9] sm:aspect-[2.1/1] max-h-[min(420px,46vh)] w-full">
            <img
              src="/hero-wc2026.png"
              alt="World Cup 2026 final match atmosphere at a packed stadium"
              className="absolute inset-0 h-full w-full object-cover object-[center_30%]"
              fetchPriority="high"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg)] via-[var(--color-bg)]/35 to-black/25 pointer-events-none"
              aria-hidden
            />
          </div>
        </div>
      </div>

      {/* Intro + countdown */}
      <section className="max-w-6xl mx-auto px-4 pt-10 pb-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-gold)] mb-4 px-3 py-1.5 rounded-full border border-[var(--color-gold)]/25 bg-[var(--color-gold)]/[0.06]">
              <span className="opacity-90">🇺🇸</span>
              <span className="opacity-90">🇲🇽</span>
              <span className="opacity-90">🇨🇦</span>
              <span className="text-zinc-300 tracking-normal normal-case font-medium text-[13px] ml-1">
                FIFA World Cup 2026
              </span>
            </p>
            <h1 className="text-[2rem] sm:text-4xl lg:text-[2.75rem] font-semibold text-[var(--color-fg)] leading-[1.15] tracking-tight mb-4">
              Predict the{' '}
              <span className="text-[var(--color-gold)]">next world champions</span>
            </h1>
            <p className="text-zinc-400 text-[15px] leading-relaxed mb-8 max-w-md">
              48 teams, one trophy. Spend coins on markets and track your picks—simple and fast.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/markets"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[14px] font-semibold bg-[var(--color-gold)] text-zinc-950 hover:bg-[var(--color-gold-light)] transition-colors"
              >
                Explore markets <ArrowRight size={16} strokeWidth={2.5} />
              </Link>
              <Link
                to="/teams"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[14px] font-medium text-zinc-300 border border-white/[0.12] hover:bg-white/[0.05] transition-colors"
              >
                Browse teams
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-2 lg:items-end shrink-0">
            <span className="text-[11px] uppercase tracking-[0.15em] text-zinc-500">Kickoff in</span>
            <CountdownTimer />
            <span className="text-[12px] text-zinc-600">June 11, 2026 · Mexico City</span>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-6xl mx-auto px-4 pb-12">
        <div className="rounded-2xl border border-white/[0.06] bg-[var(--color-surface)] px-4 py-5 sm:px-8 grid grid-cols-2 sm:grid-cols-4 gap-y-5 gap-x-4">
          {[
            { label: 'Teams', value: '48' },
            { label: 'Hosts', value: '3' },
            { label: 'Matches', value: '104' },
            { label: 'Your picks', value: predictions.length.toString() },
          ].map(({ label, value }) => (
            <div key={label} className="text-center sm:text-left">
              <div className="text-2xl font-semibold tabular-nums text-[var(--color-fg)]">{value}</div>
              <div className="text-[12px] text-zinc-500 mt-0.5">{label}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 pb-16">
        {/* Favorites */}
        <div className="mb-14">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-[var(--color-fg)] tracking-tight">Tournament favorites</h2>
              <p className="text-sm text-zinc-500 mt-0.5">Strongest contenders by odds</p>
            </div>
            <Link
              to="/markets"
              className="text-sm font-medium flex items-center gap-1 text-[var(--color-gold)] hover:text-[var(--color-gold-light)] transition-colors"
            >
              All markets <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {FAVORITES.map((team, i) => (
              <Link
                key={team.id}
                to={`/markets?team=${team.id}`}
                className="group rounded-2xl p-4 border border-white/[0.06] bg-[var(--color-surface)] hover:border-white/[0.12] transition-colors"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-4xl">{team.flag}</span>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-[var(--color-fg)] text-sm truncate">{team.name}</div>
                    <div className="text-xs text-zinc-500">{team.confederation}</div>
                  </div>
                  <div className="text-xs font-medium text-zinc-600">#{i + 1}</div>
                </div>
                <div className="flex items-end justify-between">
                  <div>
                    <div className="text-xs text-zinc-500 mb-0.5">Implied probability</div>
                    <div className="text-lg font-semibold tabular-nums text-[var(--color-gold)]">
                      {team.impliedProb.toFixed(1)}%
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-zinc-500 mb-0.5">Odds</div>
                    <div className="text-sm font-medium text-zinc-300">{team.odds}x</div>
                  </div>
                </div>
                {/* Probability bar */}
                <div className="mt-3 h-1 rounded-full bg-zinc-800">
                  <div
                    className="h-1 rounded-full"
                    style={{
                      width: `${Math.min(100, (team.impliedProb / 20) * 100)}%`,
                      background: 'var(--color-gold)',
                    }}
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Quick nav cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            {
              to: '/markets',
              icon: BarChart2,
              title: 'Prediction Markets',
              desc: 'Bet coins on tournament outcomes with real-time odds.',
              color: '#f59e0b',
            },
            {
              to: '/teams',
              icon: Globe,
              title: 'All 48 Teams',
              desc: 'Browse every qualified nation by confederation.',
              color: '#3b82f6',
            },
            {
              to: '/predictions',
              icon: Star,
              title: 'My Predictions',
              desc: `${predictions.length} active picks · ${totalPredicted.toLocaleString()} coins wagered.`,
              color: '#10b981',
            },
          ].map(({ to, icon: Icon, title, desc, color }) => (
            <Link
              key={to}
              to={to}
              className="group rounded-2xl p-5 flex gap-4 items-start border border-white/[0.06] bg-[var(--color-surface)] hover:border-white/[0.12] transition-colors"
            >
              <div className="p-2 rounded-xl shrink-0" style={{ background: `${color}18` }}>
                <Icon size={20} style={{ color }} />
              </div>
              <div>
                <div className="font-semibold text-[var(--color-fg)] mb-1">{title}</div>
                <div className="text-sm text-zinc-400 leading-relaxed">{desc}</div>
              </div>
              <ArrowRight size={16} className="text-zinc-600 group-hover:text-zinc-400 transition-colors ml-auto shrink-0 mt-1" />
            </Link>
          ))}
        </div>

        {/* Confederation breakdown */}
        <div className="mt-14">
          <h2 className="text-lg font-semibold text-[var(--color-fg)] tracking-tight mb-5">By confederation</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
            {[
              { label: 'UEFA',     count: TEAMS.filter(t => t.confederation === 'UEFA').length,     color: '#06b6d4', emoji: '🌍' },
              { label: 'AFC',      count: TEAMS.filter(t => t.confederation === 'AFC').length,      color: '#ef4444', emoji: '🌏' },
              { label: 'CAF',      count: TEAMS.filter(t => t.confederation === 'CAF').length,      color: '#f59e0b', emoji: '🌍' },
              { label: 'CONMEBOL', count: TEAMS.filter(t => t.confederation === 'CONMEBOL').length, color: '#3b82f6', emoji: '🌎' },
              { label: 'CONCACAF', count: TEAMS.filter(t => t.confederation === 'CONCACAF').length, color: '#10b981', emoji: '🌎' },
              { label: 'OFC',      count: TEAMS.filter(t => t.confederation === 'OFC').length,      color: '#8b5cf6', emoji: '🌏' },
            ].map(({ label, count, color, emoji }) => (
              <Link
                key={label}
                to={`/teams?conf=${label}`}
                className="rounded-xl p-4 text-center border border-white/[0.06] bg-[var(--color-surface)] hover:border-white/[0.12] transition-colors"
              >
                <div className="text-2xl mb-1">{emoji}</div>
                <div className="font-medium text-sm text-[var(--color-fg)]">{label}</div>
                <div className="text-xs mt-0.5" style={{ color }}>{count} teams</div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
