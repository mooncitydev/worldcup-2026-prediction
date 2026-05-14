import { useState } from 'react';
import { X, TrendingUp } from 'lucide-react';
import type { Team } from '../types';

interface BetModalProps {
  team: Team;
  coins: number;
  onConfirm: (amount: number) => void;
  onClose: () => void;
}

const QUICK_AMOUNTS = [25, 50, 100, 200, 500];

export default function BetModal({ team, coins, onConfirm, onClose }: BetModalProps) {
  const [amount, setAmount] = useState(100);
  const potentialReturn = Math.floor(amount * team.odds);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.75)' }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-2xl p-6"
        style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <span className="text-3xl">{team.flag}</span>
            <div>
              <div className="font-bold text-white">{team.name}</div>
              <div className="text-xs text-gray-400">Tournament Winner</div>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors">
            <X size={18} />
          </button>
        </div>

        {/* Odds info */}
        <div className="rounded-lg p-3 mb-5 flex justify-between items-center" style={{ background: 'var(--color-surface2)' }}>
          <div>
            <div className="text-xs text-gray-400 mb-0.5">Decimal Odds</div>
            <div className="text-2xl font-black" style={{ color: 'var(--color-gold)' }}>{team.odds}x</div>
          </div>
          <div className="text-right">
            <div className="text-xs text-gray-400 mb-0.5">Implied Probability</div>
            <div className="text-lg font-bold text-white">{team.impliedProb.toFixed(1)}%</div>
          </div>
        </div>

        {/* Quick amounts */}
        <div className="flex gap-2 mb-3 flex-wrap">
          {QUICK_AMOUNTS.map(q => (
            <button
              key={q}
              onClick={() => setAmount(q)}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                amount === q ? 'text-black font-bold' : 'text-gray-300 hover:text-white'
              }`}
              style={amount === q ? { background: 'var(--color-gold)' } : { background: 'var(--color-surface2)' }}
            >
              {q}
            </button>
          ))}
        </div>

        {/* Custom amount */}
        <div className="mb-5">
          <label className="text-xs text-gray-400 mb-1.5 block">Custom amount (min 10 coins)</label>
          <div className="flex items-center gap-2 rounded-lg px-3 py-2.5" style={{ background: 'var(--color-surface2)', border: '1px solid var(--color-border)' }}>
            <span className="text-lg">🪙</span>
            <input
              type="number"
              min={10}
              max={coins}
              value={amount}
              onChange={e => setAmount(Math.max(10, Math.min(coins, Number(e.target.value))))}
              className="flex-1 bg-transparent text-white font-bold text-lg outline-none w-full"
            />
          </div>
          <div className="text-xs text-gray-500 mt-1">Balance: 🪙 {coins.toLocaleString()}</div>
        </div>

        {/* Potential return */}
        <div className="rounded-lg p-3 mb-5 flex items-center gap-2" style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)' }}>
          <TrendingUp size={16} style={{ color: 'var(--color-gold)' }} />
          <div className="text-sm">
            <span className="text-gray-400">Potential return: </span>
            <span className="font-bold" style={{ color: 'var(--color-gold)' }}>🪙 {potentialReturn.toLocaleString()}</span>
            <span className="text-gray-500 text-xs ml-1">(profit: {(potentialReturn - amount).toLocaleString()})</span>
          </div>
        </div>

        <button
          onClick={() => { onConfirm(amount); onClose(); }}
          disabled={amount > coins || amount < 10}
          className="w-full py-3 rounded-xl font-bold text-black transition-opacity disabled:opacity-40"
          style={{ background: 'var(--color-gold)' }}
        >
          Place Prediction — 🪙 {amount.toLocaleString()}
        </button>
      </div>
    </div>
  );
}
