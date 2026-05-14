import { useState, useEffect } from 'react';
import type { Prediction } from '../types';

const STORAGE_KEY = 'wc2026_predictions';
const COINS_KEY = 'wc2026_coins';
const INITIAL_COINS = 1000;

export function usePredictions() {
  const [predictions, setPredictions] = useState<Prediction[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [coins, setCoins] = useState<number>(() => {
    try {
      const raw = localStorage.getItem(COINS_KEY);
      return raw ? Number(raw) : INITIAL_COINS;
    } catch {
      return INITIAL_COINS;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(predictions));
  }, [predictions]);

  useEffect(() => {
    localStorage.setItem(COINS_KEY, String(coins));
  }, [coins]);

  const placePrediction = (marketId: string, teamId: string, amount: number): boolean => {
    if (amount > coins) return false;
    if (amount < 10) return false;
    const existing = predictions.find(p => p.marketId === marketId && p.teamId === teamId);
    if (existing) {
      setPredictions(prev =>
        prev.map(p =>
          p.marketId === marketId && p.teamId === teamId
            ? { ...p, amount: p.amount + amount, placedAt: new Date().toISOString() }
            : p
        )
      );
    } else {
      setPredictions(prev => [
        ...prev,
        { marketId, teamId, amount, placedAt: new Date().toISOString() },
      ]);
    }
    setCoins(c => c - amount);
    return true;
  };

  const removePrediction = (marketId: string, teamId: string) => {
    const pred = predictions.find(p => p.marketId === marketId && p.teamId === teamId);
    if (pred) {
      setCoins(c => c + pred.amount);
      setPredictions(prev => prev.filter(p => !(p.marketId === marketId && p.teamId === teamId)));
    }
  };

  const totalWagered = predictions.reduce((s, p) => s + p.amount, 0);

  return { predictions, coins, placePrediction, removePrediction, totalWagered };
}
