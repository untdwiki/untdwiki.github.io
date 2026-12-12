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
  // Obsidian black + liquid silver metallic (matches Jaehwan.png)
  unnamed: {
    label: 'UnNAMED',
    rank: 100,
    color: '#e2e8f0',
    bg: 'rgba(226, 232, 240, 0.12)',
    border: 'rgba(226, 232, 240, 0.5)',
    glow: '0 0 24px rgba(226, 232, 240, 0.28)',
    gradient: 'linear-gradient(135deg, #ffffff 0%, #94a3b8 48%, #475569 100%)',
    isPrismatic: true,
  },
  // Iridescent mint-aqua to pale champagne gold (matches Tesla.png)
  monarch: {
    label: 'Monarch',
    rank: 90,
    color: '#6ee7b7',
    bg: 'rgba(110, 231, 183, 0.13)',
    border: 'rgba(110, 231, 183, 0.48)',
    glow: '0 0 24px rgba(110, 231, 183, 0.3)',
    gradient: 'linear-gradient(135deg, #5eead4 0%, #a7f3d0 52%, #fef08a 100%)',
  },
  // Blazing crimson scarlet (matches Astolfo.png)
  secret: {
    label: 'Secret',
    rank: 80,
    color: '#ff2a4b',
    bg: 'rgba(255, 42, 75, 0.14)',
    border: 'rgba(255, 42, 75, 0.5)',
    glow: '0 0 24px rgba(255, 42, 75, 0.32)',
    gradient: 'linear-gradient(135deg, #ff3b5c 0%, #dc2626 55%, #991b1b 100%)',
  },
  // Pastel iridescent pearl: lavender -> sky -> champagne gold (matches Cheng Xiaoshi.png)
  exclusive: {
    label: 'Exclusive',
    rank: 75,
    color: '#c4b5fd',
    bg: 'rgba(196, 181, 253, 0.14)',
    border: 'rgba(196, 181, 253, 0.5)',
    glow: '0 0 24px rgba(196, 181, 253, 0.32)',
    gradient: 'linear-gradient(135deg, #c4b5fd 0%, #93c5fd 45%, #fef08a 78%, #f0abfc 100%)',
  },
  // Vibrant prismatic rainbow (matches Bocchi.png)
  mythic: {
    label: 'Mythic',
    rank: 70,
    color: '#38bdf8',
    bg: 'rgba(56, 189, 248, 0.14)',
    border: 'rgba(56, 189, 248, 0.48)',
    glow: '0 0 24px rgba(56, 189, 248, 0.3)',
    gradient:
      'linear-gradient(135deg, #ff7a00 0%, #facc15 28%, #22c55e 52%, #06b6d4 76%, #3b82f6 100%)',
  },
  legendary: {
    label: 'Legendary',
    rank: 60,
    color: '#facc15',
    bg: 'rgba(250, 204, 21, 0.14)',
    border: 'rgba(250, 204, 21, 0.42)',
    glow: '0 0 20px rgba(250, 204, 21, 0.24)',
    gradient: 'linear-gradient(135deg, #fde047 0%, #f97316 100%)',
  },
  epic: {
    label: 'Epic',
    rank: 50,
    color: '#a78bfa',
    bg: 'rgba(167, 139, 250, 0.14)',
    border: 'rgba(167, 139, 250, 0.42)',
    glow: '0 0 20px rgba(167, 139, 250, 0.24)',
    gradient: 'linear-gradient(135deg, #c084fc 0%, #7c3aed 100%)',
  },
  rare: {
    label: 'Rare',
    rank: 40,
    color: '#60a5fa',
    bg: 'rgba(96, 165, 250, 0.14)',
    border: 'rgba(96, 165, 250, 0.42)',
    glow: '0 0 18px rgba(96, 165, 250, 0.22)',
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
  earth: {
    color: '#d97706',
    bg: 'rgba(217, 119, 6, 0.14)',
    border: 'rgba(217, 119, 6, 0.35)',
    symbol: '◆',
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
  rose: {
    color: '#f472b6',
    bg: 'rgba(244, 114, 182, 0.14)',
    border: 'rgba(244, 114, 182, 0.35)',
    symbol: '✿',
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
      return '#ff4d6d';
    case 'spirit':
      return '#38bdf8';
    case 'force':
      return '#fbbf24';
    case 'farm':
      return '#4ade80';
    case 'true':
      return '#e2e8f0';
    default:
      return '#a78bfa';
  }
}
