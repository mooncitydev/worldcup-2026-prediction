import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, TrendingUp, CheckCircle2 } from 'lucide-react';
import { ALL_TEAMS_BY_ODDS, CONFEDERATIONS } from '../data/teams';
import BetModal from '../components/BetModal';
import type { Prediction, Confederation, Team } from '../types';

interface MarketsPageProps {
  predictions: Prediction[];
  coins: number;
  onPlacePrediction: (marketId: string, teamId: string, amount: number) => boolean;
}

type SortKey = 'odds' | 'prob' | 'name';

const MARKET_ID = 'tournament-winner';

export default function MarketsPage({ predictions, coins, onPlacePrediction }: MarketsPageProps) {
  const [search, setSearch] = useState('');
  const [confFilter, setConfFilter] = useState<Confederation | 'ALL'>('ALL');
  const [sortBy, setSortBy] = useState<SortKey>('odds');
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);

  const myPicks = new Set(
    predictions.filter(p => p.marketId === MARKET_ID).map(p => p.teamId)
  );

  const filtered = useMemo(() => {
    let list = [...ALL_TEAMS_BY_ODDS];
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(t => t.name.toLowerCase().includes(q));
    }
    if (confFilter !== 'ALL') {
      list = list.filter(t => t.confederation === confFilter);
    }
    if (sortBy === 'prob') list.sort((a, b) => b.impliedProb - a.impliedProb);
    else if (sortBy === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
    else list.sort((a, b) => a.odds - b.odds);
    return list;
  }, [search, confFilter, sortBy]);

  const totalVolume = predictions.filter(p => p.marketId === MARKET_ID).reduce((s, p) => s + p.amount, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-black text-white mb-1">Tournament Winner</h1>
            <p className="text-gray-400">Which nation will lift the FIFA World Cup 2026 trophy?</p>
          </div>
          <div className="flex gap-4">
            <div className="text-right">
              <div className="text-xs text-gray-500 mb-0.5">Your picks</div>
              <div className="text-xl font-bold text-white">{myPicks.size}</div>
            </div>
            <div className="text-right">
              <div className="text-xs text-gray-500 mb-0.5">Coins wagered</div>
              <div className="text-xl font-bold" style={{ color: 'var(--color-gold)' }}>🪙 {totalVolume.toLocaleString()}</div>
            </div>
          </div>
        </div>

        {/* Info bar */}
        <div className="mt-4 rounded-xl p-3 flex flex-wrap gap-4 items-center text-sm" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
          <div className="flex items-center gap-1.5 text-gray-400">
            <TrendingUp size={14} style={{ color: 'var(--color-gold)' }} />
            <span>Odds shown are decimal (1x = break even)</span>
          </div>
          <div className="flex items-center gap-1.5 text-gray-400">
            <CheckCircle2 size={14} className="text-green-400" />
            <span>Minimum bet: 🪙 10 coins</span>
          </div>
          <div className="ml-auto text-xs text-gray-600">
            Closes: June 11, 2026
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        {/* Search */}
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg flex-1 min-w-40" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
          <Search size={14} className="text-gray-500 shrink-0" />
          <input
            type="text"
            placeholder="Search team..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="bg-transparent text-white text-sm outline-none w-full placeholder-gray-600"
          />
        </div>

        {/* Confederation filter */}
        <div className="flex gap-1 flex-wrap">
          {(['ALL', 'UEFA', 'CONMEBOL', 'AFC', 'CAF', 'CONCACAF', 'OFC'] as const).map(conf => (
            <button
              key={conf}
              onClick={() => setConfFilter(conf)}
              className="px-3 py-2 rounded-lg text-xs font-semibold transition-colors"
              style={
                confFilter === conf
                  ? { background: 'var(--color-gold)', color: '#000' }
                  : { background: 'var(--color-surface)', color: '#9ca3af', border: '1px solid var(--color-border)' }
              }
            >
              {conf}
            </button>
          ))}
        </div>

        {/* Sort */}
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
          <SlidersHorizontal size={13} className="text-gray-500" />
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value as SortKey)}
            className="bg-transparent text-gray-300 text-xs outline-none cursor-pointer"
          >
            <option value="odds" style={{ background: '#111827' }}>Sort: Best odds</option>
            <option value="prob" style={{ background: '#111827' }}>Sort: Probability</option>
            <option value="name" style={{ background: '#111827' }}>Sort: Name</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid var(--color-border)' }}>
        {/* Table header */}
        <div className="grid grid-cols-12 gap-2 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500" style={{ background: 'var(--color-surface2)' }}>
          <div className="col-span-1">#</div>
          <div className="col-span-5 sm:col-span-4">Team</div>
          <div className="col-span-2 hidden sm:block">Confederation</div>
          <div className="col-span-2 text-right">Odds</div>
          <div className="col-span-2 text-right">Probability</div>
          <div className="col-span-3 sm:col-span-1 text-right">Action</div>
        </div>

        {/* Rows */}
        <div>
          {filtered.map((team, i) => {
            const picked = myPicks.has(team.id);
            const myPred = predictions.find(p => p.marketId === MARKET_ID && p.teamId === team.id);
            return (
              <div
                key={team.id}
                className="grid grid-cols-12 gap-2 px-4 py-3.5 items-center transition-colors hover:bg-white/[0.02] border-t"
                style={{ borderColor: 'var(--color-border)', background: picked ? 'rgba(245,158,11,0.04)' : undefined }}
              >
                <div className="col-span-1 text-gray-600 text-sm">{i + 1}</div>

                {/* Team */}
                <div className="col-span-5 sm:col-span-4 flex items-center gap-2.5">
                  <span className="text-2xl">{team.flag}</span>
                  <div className="min-w-0">
                    <div className="font-semibold text-white text-sm truncate">{team.name}</div>
                    {team.isHost && (
                      <span className="text-xs px-1.5 py-0.5 rounded" style={{ background: 'rgba(16,185,129,0.12)', color: '#10b981' }}>
                        Host
                      </span>
                    )}
                    {team.isFavorite && !team.isHost && (
                      <span className="text-xs px-1.5 py-0.5 rounded" style={{ background: 'rgba(245,158,11,0.12)', color: 'var(--color-gold)' }}>
                        Favorite
                      </span>
                    )}
                  </div>
                </div>

                {/* Confederation */}
                <div className="col-span-2 hidden sm:flex items-center">
                  <span
                    className="text-xs px-2 py-0.5 rounded-full font-medium"
                    style={{
                      background: `${CONFEDERATIONS[team.confederation]?.color}18`,
                      color: CONFEDERATIONS[team.confederation]?.color,
                    }}
                  >
                    {team.confederation}
                  </span>
                </div>

                {/* Odds */}
                <div className="col-span-2 text-right">
                  <span className="font-bold text-white">{team.odds}x</span>
                </div>

                {/* Probability */}
                <div className="col-span-2 text-right">
                  <div className="font-semibold text-sm" style={{ color: 'var(--color-gold-light)' }}>
                    {team.impliedProb.toFixed(1)}%
                  </div>
                </div>

                {/* Action */}
                <div className="col-span-3 sm:col-span-1 flex justify-end">
                  {picked ? (
                    <button
                      onClick={() => setSelectedTeam(team)}
                      className="flex items-center gap-1 text-xs px-2 py-1.5 rounded-lg font-semibold transition-colors"
                      style={{ background: 'rgba(245,158,11,0.12)', color: 'var(--color-gold)' }}
                      title={`You bet 🪙${myPred?.amount}`}
                    >
                      <CheckCircle2 size={12} />
                      <span className="hidden sm:inline">🪙{myPred?.amount}</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => setSelectedTeam(team)}
                      className="text-xs px-3 py-1.5 rounded-lg font-semibold transition-opacity hover:opacity-80 text-black"
                      style={{ background: 'var(--color-gold)' }}
                    >
                      Predict
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-4 text-xs text-gray-600 text-center">
        Showing {filtered.length} of {ALL_TEAMS_BY_ODDS.length} teams
      </div>

      {/* Bet Modal */}
      {selectedTeam && (
        <BetModal
          team={selectedTeam}
          coins={coins}
          onConfirm={(amount) => onPlacePrediction(MARKET_ID, selectedTeam.id, amount)}
          onClose={() => setSelectedTeam(null)}
        />
      )}
    </div>
  );
}
