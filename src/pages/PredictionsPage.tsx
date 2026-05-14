import { Trash2, TrendingUp, Coins, Trophy, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Prediction } from '../types';
import { TEAMS } from '../data/teams';

interface PredictionsPageProps {
  predictions: Prediction[];
  coins: number;
  onRemove: (marketId: string, teamId: string) => void;
}

export default function PredictionsPage({ predictions, coins, onRemove }: PredictionsPageProps) {
  const totalWagered = predictions.reduce((s, p) => s + p.amount, 0);

  const winnerPicks = predictions.filter(p => p.marketId === 'tournament-winner');

  const potentialMax = winnerPicks.reduce((best, p) => {
    const team = TEAMS.find(t => t.id === p.teamId);
    if (!team) return best;
    const ret = Math.floor(p.amount * team.odds);
    return Math.max(best, ret);
  }, 0);

  if (predictions.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <div className="text-6xl mb-6">🏆</div>
        <h1 className="text-2xl font-black text-white mb-3">No predictions yet</h1>
        <p className="text-gray-400 mb-8">
          You have 🪙 {coins.toLocaleString()} coins ready to spend. Head to the markets and make your picks!
        </p>
        <Link
          to="/markets"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-black"
          style={{ background: 'var(--color-gold)' }}
        >
          Explore Markets <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-white mb-1">My Predictions</h1>
        <p className="text-gray-400">Your active picks for the 2026 World Cup</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        {[
          { icon: Coins,     label: 'Coins Left',       value: `🪙 ${coins.toLocaleString()}`,           color: 'var(--color-gold)' },
          { icon: TrendingUp,label: 'Total Wagered',     value: `🪙 ${totalWagered.toLocaleString()}`,    color: '#3b82f6' },
          { icon: Trophy,    label: 'Best Return',       value: `🪙 ${potentialMax.toLocaleString()}`,    color: '#10b981' },
          { icon: Trophy,    label: 'Active Picks',      value: String(predictions.length),               color: '#8b5cf6' },
        ].map(({ icon: Icon, label, value, color }) => (
          <div
            key={label}
            className="rounded-xl p-4"
            style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
          >
            <div className="flex items-center gap-1.5 text-gray-500 text-xs mb-2">
              <Icon size={12} />
              {label}
            </div>
            <div className="font-black text-base" style={{ color }}>{value}</div>
          </div>
        ))}
      </div>

      {/* Picks list */}
      <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid var(--color-border)' }}>
        <div className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500 grid grid-cols-12 gap-2" style={{ background: 'var(--color-surface2)' }}>
          <div className="col-span-5">Team</div>
          <div className="col-span-2 text-right">Staked</div>
          <div className="col-span-2 text-right">Odds</div>
          <div className="col-span-2 text-right">Return</div>
          <div className="col-span-1" />
        </div>

        {winnerPicks.map(pred => {
          const team = TEAMS.find(t => t.id === pred.teamId);
          if (!team) return null;
          const ret = Math.floor(pred.amount * team.odds);
          const profit = ret - pred.amount;
          return (
            <div
              key={`${pred.marketId}-${pred.teamId}`}
              className="grid grid-cols-12 gap-2 px-4 py-4 items-center border-t hover:bg-white/[0.02] transition-colors"
              style={{ borderColor: 'var(--color-border)' }}
            >
              {/* Team */}
              <div className="col-span-5 flex items-center gap-2.5">
                <span className="text-2xl">{team.flag}</span>
                <div className="min-w-0">
                  <div className="font-semibold text-white text-sm truncate">{team.name}</div>
                  <div className="text-xs text-gray-500">
                    {new Date(pred.placedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </div>
                </div>
              </div>

              {/* Staked */}
              <div className="col-span-2 text-right">
                <span className="font-semibold text-sm text-white">🪙 {pred.amount}</span>
              </div>

              {/* Odds */}
              <div className="col-span-2 text-right">
                <span className="font-bold text-gray-300">{team.odds}x</span>
              </div>

              {/* Return */}
              <div className="col-span-2 text-right">
                <div className="font-bold text-sm" style={{ color: 'var(--color-gold)' }}>🪙 {ret.toLocaleString()}</div>
                <div className="text-xs text-gray-500">+{profit.toLocaleString()}</div>
              </div>

              {/* Remove */}
              <div className="col-span-1 flex justify-end">
                <button
                  onClick={() => onRemove(pred.marketId, pred.teamId)}
                  className="text-gray-600 hover:text-red-400 transition-colors p-1"
                  title="Remove prediction"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Best pick highlight */}
      {winnerPicks.length > 0 && (() => {
        const best = winnerPicks.reduce((b, p) => {
          const team = TEAMS.find(t => t.id === p.teamId);
          if (!team) return b;
          const ret = Math.floor(p.amount * team.odds);
          return ret > (b ? Math.floor(b.amount * (TEAMS.find(t => t.id === b.teamId)?.odds ?? 1)) : 0) ? p : b;
        });
        const bestTeam = TEAMS.find(t => t.id === best.teamId);
        if (!bestTeam) return null;
        return (
          <div className="mt-5 rounded-xl p-4 flex items-center gap-3" style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.18)' }}>
            <TrendingUp size={18} style={{ color: 'var(--color-gold)' }} />
            <div className="text-sm">
              <span className="text-gray-400">Best pick: </span>
              <span className="font-bold text-white">{bestTeam.flag} {bestTeam.name}</span>
              <span className="text-gray-400"> — potential return of </span>
              <span className="font-bold" style={{ color: 'var(--color-gold)' }}>🪙 {potentialMax.toLocaleString()}</span>
            </div>
          </div>
        );
      })()}

      <div className="mt-6 text-center">
        <Link
          to="/markets"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm"
          style={{ border: '1px solid var(--color-border)', color: 'var(--color-gold)' }}
        >
          Add more picks <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
