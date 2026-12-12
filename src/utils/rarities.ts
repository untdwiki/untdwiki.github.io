export interface RarityTheme {
  label: string;
  rank: number;
  color: string;
  bg: string;
  border: string;
  glow: string;
  gradient: string;
  isPrismatic?: boolean;
}

const RARITY_THEMES: Record<string, RarityTheme> = {
  unnamed: {
    label: 'UnNAMED',
    rank: 100,
    color: '#e879f9',
    bg: 'rgba(192, 132, 252, 0.14)',
    border: 'rgba(216, 180, 254, 0.5)',
    glow: '0 0 28px rgba(192, 132, 252, 0.32)',
    gradient: 'linear-gradient(135deg, #c084fc 0%, #38bdf8 50%, #fbbf24 100%)',
    isPrismatic: true,
  },
  monarch: {
    label: 'Monarch',
    rank: 90,
    color: '#fbbf24',
    bg: 'rgba(245, 158, 11, 0.14)',
    border: 'rgba(251, 191, 36, 0.48)',
    glow: '0 0 26px rgba(245, 158, 11, 0.28)',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 55%, #a855f7 100%)',
  },
  secret: {
    label: 'Secret',
    rank: 80,
    color: '#fb7185',
    bg: 'rgba(244, 63, 94, 0.14)',
    border: 'rgba(251, 113, 133, 0.46)',
    glow: '0 0 24px rgba(244, 63, 94, 0.25)',
    gradient: 'linear-gradient(135deg, #f43f5e 0%, #ec4899 100%)',
  },
  mythic: {
    label: 'Mythic',
    rank: 70,
    color: '#38bdf8',
    bg: 'rgba(56, 189, 248, 0.14)',
    border: 'rgba(56, 189, 248, 0.44)',
    glow: '0 0 22px rgba(56, 189, 248, 0.22)',
    gradient: 'linear-gradient(135deg, #38bdf8 0%, #6366f1 100%)',
  },
  legendary: {
    label: 'Legendary',
    rank: 60,
    color: '#facc15',
    bg: 'rgba(250, 204, 21, 0.14)',
    border: 'rgba(250, 204, 21, 0.4)',
    glow: '0 0 18px rgba(250, 204, 21, 0.2)',
    gradient: 'linear-gradient(135deg, #facc15 0%, #f97316 100%)',
  },
  epic: {
    label: 'Epic',
    rank: 50,
    color: '#a78bfa',
    bg: 'rgba(167, 139, 250, 0.14)',
    border: 'rgba(167, 139, 250, 0.4)',
    glow: '0 0 18px rgba(167, 139, 250, 0.2)',
    gradient: 'linear-gradient(135deg, #a78bfa 0%, #7c3aed 100%)',
  },
  rare: {
    label: 'Rare',
    rank: 40,
    color: '#60a5fa',
    bg: 'rgba(96, 165, 250, 0.14)',
    border: 'rgba(96, 165, 250, 0.4)',
    glow: '0 0 16px rgba(96, 165, 250, 0.18)',
    gradient: 'linear-gradient(135deg, #60a5fa 0%, #2563eb 100%)',
  },
};

const DEFAULT_RARITY: RarityTheme = {
  label: 'Unknown',
  rank: 10,
  color: '#94a3b8',
  bg: 'rgba(148, 163, 184, 0.12)',
  border: 'rgba(148, 163, 184, 0.35)',
  glow: '0 0 14px rgba(148, 163, 184, 0.15)',
  gradient: 'linear-gradient(135deg, #64748b 0%, #94a3b8 100%)',
};

export function getRarityTheme(rarity?: string): RarityTheme {
  if (!rarity) return DEFAULT_RARITY;
  const key = rarity.trim().toLowerCase();
  return RARITY_THEMES[key] ?? { ...DEFAULT_RARITY, label: rarity };
}

export interface ElementTheme {
  color: string;
  bg: string;
  border: string;
  symbol: string;
}

const ELEMENT_THEMES: Record<string, ElementTheme> = {
  fire: {
    color: '#fb923c',
    bg: 'rgba(251, 146, 60, 0.14)',
    border: 'rgba(251, 146, 60, 0.35)',
    symbol: '🔥',
  },
  water: {
    color: '#38bdf8',
    bg: 'rgba(56, 189, 248, 0.14)',
    border: 'rgba(56, 189, 248, 0.35)',
    symbol: '💧',
  },
  storm: {
    color: '#fde047',
    bg: 'rgba(253, 224, 71, 0.13)',
    border: 'rgba(253, 224, 71, 0.35)',
    symbol: '⚡',
  },
  light: {
    color: '#fef08a',
    bg: 'rgba(254, 240, 138, 0.13)',
    border: 'rgba(254, 240, 138, 0.36)',
    symbol: '✦',
  },
  dark: {
    color: '#c084fc',
    bg: 'rgba(192, 132, 252, 0.14)',
    border: 'rgba(192, 132, 252, 0.36)',
    symbol: '☾',
  },
  force: {
    color: '#f472b6',
    bg: 'rgba(244, 114, 182, 0.14)',
    border: 'rgba(244, 114, 182, 0.35)',
    symbol: '◈',
  },
};

export function getElementTheme(element: string): ElementTheme {
  const key = element.trim().toLowerCase();
  return (
    ELEMENT_THEMES[key] ?? {
      color: '#cbd5e1',
      bg: 'rgba(148, 163, 184, 0.14)',
      border: 'rgba(148, 163, 184, 0.3)',
      symbol: '◆',
    }
  );
}

export function getClassColor(unitClass: string): string {
  switch (unitClass.trim().toLowerCase()) {
    case 'calamity':
      return '#fb7185';
    case 'spirit':
      return '#38bdf8';
    case 'force':
      return '#f59e0b';
    case 'farm':
      return '#4ade80';
    default:
      return '#a78bfa';
  }
}
