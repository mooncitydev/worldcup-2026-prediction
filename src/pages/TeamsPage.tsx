import { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { TEAMS, CONFEDERATIONS } from '../data/teams';
import type { Confederation } from '../types';

export default function TeamsPage() {
  const [searchParams] = useSearchParams();
  const defaultConf = (searchParams.get('conf') as Confederation | null) || 'ALL';
  const [confFilter, setConfFilter] = useState<Confederation | 'ALL'>(defaultConf as Confederation | 'ALL');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    let list = [...TEAMS];
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(t => t.name.toLowerCase().includes(q));
    }
    if (confFilter !== 'ALL') {
      list = list.filter(t => t.confederation === confFilter);
    }
    return list;
  }, [search, confFilter]);

  // Group by confederation
  const grouped = useMemo(() => {
    const order: Confederation[] = ['UEFA', 'CONMEBOL', 'AFC', 'CAF', 'CONCACAF', 'OFC'];
    const groups: Record<string, typeof filtered> = {};
    for (const conf of order) {
      const t = filtered.filter(team => team.confederation === conf);
      if (t.length) groups[conf] = t;
    }
    return groups;
  }, [filtered]);

  const confs: Array<Confederation | 'ALL'> = ['ALL', 'UEFA', 'CONMEBOL', 'AFC', 'CAF', 'CONCACAF', 'OFC'];

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-black text-white mb-1">All 48 Teams</h1>
        <p className="text-gray-400">Every nation qualified for the 2026 FIFA World Cup</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-8">
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg flex-1 min-w-44" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
          <Search size={14} className="text-gray-500 shrink-0" />
          <input
            type="text"
            placeholder="Search team..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="bg-transparent text-white text-sm outline-none w-full placeholder-gray-600"
          />
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {confs.map(conf => (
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
              {conf === 'ALL' ? 'All Confederations' : conf}
            </button>
          ))}
        </div>
      </div>

      {/* Groups */}
      {Object.entries(grouped).map(([conf, teams]) => (
        <div key={conf} className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <div
              className="w-1 h-5 rounded-full"
              style={{ background: CONFEDERATIONS[conf]?.color }}
            />
            <h2 className="text-base font-bold text-white">{CONFEDERATIONS[conf]?.fullName}</h2>
            <span className="text-xs text-gray-500">{teams.length} teams</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
            {teams.sort((a, b) => a.odds - b.odds).map(team => (
              <Link
                key={team.id}
                to={`/markets?team=${team.id}`}
                className="group rounded-xl p-4 flex items-center gap-3 hover:border-white/10 transition-colors"
                style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
              >
                <span className="text-3xl shrink-0">{team.flag}</span>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm text-white truncate">{team.name}</div>
                  <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                    <span className="text-xs text-gray-500">{team.odds}x</span>
                    <span className="text-gray-700">·</span>
                    <span className="text-xs" style={{ color: 'var(--color-gold)' }}>{team.impliedProb.toFixed(1)}%</span>
                    {team.isHost && (
                      <span className="text-xs px-1 py-0.5 rounded" style={{ background: 'rgba(16,185,129,0.12)', color: '#10b981' }}>Host</span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      ))}

      {filtered.length === 0 && (
        <div className="text-center py-20 text-gray-500">
          No teams match your search.
        </div>
      )}
    </div>
  );
}
