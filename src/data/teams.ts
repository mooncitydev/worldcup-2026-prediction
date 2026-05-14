import type { Team } from '../types';

export const TEAMS: Team[] = [
  // Hosts (auto-qualified)
  { id: 'usa',   name: 'United States',       flag: '🇺🇸', confederation: 'CONCACAF', odds: 17,   impliedProb: 5.9,  isHost: true },
  { id: 'mex',   name: 'Mexico',              flag: '🇲🇽', confederation: 'CONCACAF', odds: 34,   impliedProb: 2.9,  isHost: true },
  { id: 'can',   name: 'Canada',              flag: '🇨🇦', confederation: 'CONCACAF', odds: 51,   impliedProb: 2.0,  isHost: true },

  // UEFA — Europe
  { id: 'fra',   name: 'France',              flag: '🇫🇷', confederation: 'UEFA',     odds: 5.5,  impliedProb: 18.2, isFavorite: true },
  { id: 'esp',   name: 'Spain',               flag: '🇪🇸', confederation: 'UEFA',     odds: 6.0,  impliedProb: 16.7, isFavorite: true },
  { id: 'eng',   name: 'England',             flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', confederation: 'UEFA',     odds: 9.0,  impliedProb: 11.1, isFavorite: true },
  { id: 'por',   name: 'Portugal',            flag: '🇵🇹', confederation: 'UEFA',     odds: 11,   impliedProb: 9.1,  isFavorite: true },
  { id: 'ger',   name: 'Germany',             flag: '🇩🇪', confederation: 'UEFA',     odds: 11,   impliedProb: 9.1,  isFavorite: true },
  { id: 'ned',   name: 'Netherlands',         flag: '🇳🇱', confederation: 'UEFA',     odds: 17,   impliedProb: 5.9  },
  { id: 'bel',   name: 'Belgium',             flag: '🇧🇪', confederation: 'UEFA',     odds: 21,   impliedProb: 4.8  },
  { id: 'cro',   name: 'Croatia',             flag: '🇭🇷', confederation: 'UEFA',     odds: 26,   impliedProb: 3.8  },
  { id: 'aut',   name: 'Austria',             flag: '🇦🇹', confederation: 'UEFA',     odds: 51,   impliedProb: 2.0  },
  { id: 'swe',   name: 'Sweden',              flag: '🇸🇪', confederation: 'UEFA',     odds: 51,   impliedProb: 2.0  },
  { id: 'sui',   name: 'Switzerland',         flag: '🇨🇭', confederation: 'UEFA',     odds: 51,   impliedProb: 2.0  },
  { id: 'nor',   name: 'Norway',              flag: '🇳🇴', confederation: 'UEFA',     odds: 67,   impliedProb: 1.5  },
  { id: 'tur',   name: 'Türkiye',             flag: '🇹🇷', confederation: 'UEFA',     odds: 81,   impliedProb: 1.2  },
  { id: 'sco',   name: 'Scotland',            flag: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', confederation: 'UEFA',     odds: 151,  impliedProb: 0.7  },
  { id: 'cze',   name: 'Czechia',             flag: '🇨🇿', confederation: 'UEFA',     odds: 151,  impliedProb: 0.7  },
  { id: 'bih',   name: 'Bosnia & Herzegovina',flag: '🇧🇦', confederation: 'UEFA',     odds: 201,  impliedProb: 0.5  },

  // CONMEBOL — South America
  { id: 'arg',   name: 'Argentina',           flag: '🇦🇷', confederation: 'CONMEBOL', odds: 6.5,  impliedProb: 15.4, isFavorite: true },
  { id: 'bra',   name: 'Brazil',              flag: '🇧🇷', confederation: 'CONMEBOL', odds: 7.5,  impliedProb: 13.3, isFavorite: true },
  { id: 'col',   name: 'Colombia',            flag: '🇨🇴', confederation: 'CONMEBOL', odds: 26,   impliedProb: 3.8  },
  { id: 'uru',   name: 'Uruguay',             flag: '🇺🇾', confederation: 'CONMEBOL', odds: 26,   impliedProb: 3.8  },
  { id: 'ecu',   name: 'Ecuador',             flag: '🇪🇨', confederation: 'CONMEBOL', odds: 67,   impliedProb: 1.5  },
  { id: 'par',   name: 'Paraguay',            flag: '🇵🇾', confederation: 'CONMEBOL', odds: 151,  impliedProb: 0.7  },

  // AFC — Asia
  { id: 'jpn',   name: 'Japan',               flag: '🇯🇵', confederation: 'AFC',      odds: 34,   impliedProb: 2.9  },
  { id: 'kor',   name: 'South Korea',         flag: '🇰🇷', confederation: 'AFC',      odds: 81,   impliedProb: 1.2  },
  { id: 'aus',   name: 'Australia',           flag: '🇦🇺', confederation: 'AFC',      odds: 101,  impliedProb: 1.0  },
  { id: 'irn',   name: 'Iran',                flag: '🇮🇷', confederation: 'AFC',      odds: 101,  impliedProb: 1.0  },
  { id: 'sau',   name: 'Saudi Arabia',        flag: '🇸🇦', confederation: 'AFC',      odds: 101,  impliedProb: 1.0  },
  { id: 'qat',   name: 'Qatar',               flag: '🇶🇦', confederation: 'AFC',      odds: 251,  impliedProb: 0.4  },
  { id: 'jor',   name: 'Jordan',              flag: '🇯🇴', confederation: 'AFC',      odds: 301,  impliedProb: 0.3  },
  { id: 'uzb',   name: 'Uzbekistan',          flag: '🇺🇿', confederation: 'AFC',      odds: 251,  impliedProb: 0.4  },
  { id: 'irq',   name: 'Iraq',                flag: '🇮🇶', confederation: 'AFC',      odds: 201,  impliedProb: 0.5  },

  // CAF — Africa
  { id: 'mar',   name: 'Morocco',             flag: '🇲🇦', confederation: 'CAF',      odds: 21,   impliedProb: 4.8  },
  { id: 'sen',   name: 'Senegal',             flag: '🇸🇳', confederation: 'CAF',      odds: 51,   impliedProb: 2.0  },
  { id: 'nga',   name: 'Egypt',               flag: '🇪🇬', confederation: 'CAF',      odds: 101,  impliedProb: 1.0  },
  { id: 'civ',   name: 'Ivory Coast',         flag: '🇨🇮', confederation: 'CAF',      odds: 101,  impliedProb: 1.0  },
  { id: 'alg',   name: 'Algeria',             flag: '🇩🇿', confederation: 'CAF',      odds: 101,  impliedProb: 1.0  },
  { id: 'gha',   name: 'Ghana',               flag: '🇬🇭', confederation: 'CAF',      odds: 151,  impliedProb: 0.7  },
  { id: 'tun',   name: 'Tunisia',             flag: '🇹🇳', confederation: 'CAF',      odds: 201,  impliedProb: 0.5  },
  { id: 'drc',   name: 'DR Congo',            flag: '🇨🇩', confederation: 'CAF',      odds: 201,  impliedProb: 0.5  },
  { id: 'saf',   name: 'South Africa',        flag: '🇿🇦', confederation: 'CAF',      odds: 251,  impliedProb: 0.4  },
  { id: 'cpv',   name: 'Cape Verde',          flag: '🇨🇻', confederation: 'CAF',      odds: 301,  impliedProb: 0.3  },

  // OFC — Oceania
  { id: 'nzl',   name: 'New Zealand',         flag: '🇳🇿', confederation: 'OFC',      odds: 501,  impliedProb: 0.2  },

  // CONCACAF (non-hosts)
  { id: 'pan',   name: 'Panama',              flag: '🇵🇦', confederation: 'CONCACAF', odds: 201,  impliedProb: 0.5  },
  { id: 'hai',   name: 'Haiti',               flag: '🇭🇹', confederation: 'CONCACAF', odds: 501,  impliedProb: 0.2  },
  { id: 'cur',   name: 'Curaçao',             flag: '🇨🇼', confederation: 'CONCACAF', odds: 501,  impliedProb: 0.2  },
];

export const CONFEDERATIONS: Record<string, { name: string; fullName: string; color: string }> = {
  AFC:      { name: 'AFC',      fullName: 'Asia (AFC)',                    color: '#ef4444' },
  CAF:      { name: 'CAF',      fullName: 'Africa (CAF)',                  color: '#f59e0b' },
  CONCACAF: { name: 'CONCACAF', fullName: 'North/Central America (CONCACAF)', color: '#10b981' },
  CONMEBOL: { name: 'CONMEBOL', fullName: 'South America (CONMEBOL)',      color: '#3b82f6' },
  OFC:      { name: 'OFC',      fullName: 'Oceania (OFC)',                 color: '#8b5cf6' },
  UEFA:     { name: 'UEFA',     fullName: 'Europe (UEFA)',                 color: '#06b6d4' },
};

export const FAVORITES = TEAMS.filter(t => t.isFavorite).sort((a, b) => a.odds - b.odds);
export const ALL_TEAMS_BY_ODDS = [...TEAMS].sort((a, b) => a.odds - b.odds);
