const BASE = import.meta.env.BASE_URL;

const ELEMENT_ICONS: Record<string, string> = {
  dark: `${BASE}assets/elements/dark_icon3.png`,
  earth: `${BASE}assets/elements/Earth_icon_copy2.png`,
  fire: `${BASE}assets/elements/fire_icon.png`,
  light: `${BASE}assets/elements/light_icon.png`,
  rose: `${BASE}assets/elements/rose_icon.png`,
  storm: `${BASE}assets/elements/storm_icon.png`,
  water: `${BASE}assets/elements/Water_icon_copy2.png`,
  force: `${BASE}assets/classes/force_icon.png`,
};

const CLASS_ICONS: Record<string, string> = {
  force: `${BASE}assets/classes/force_icon.png`,
  spirit: `${BASE}assets/classes/spirit_icon2.png`,
  true: `${BASE}assets/classes/true_icon.png`,
};

const UNIT_ICON_FILES: Array<{ match: (lower: string) => boolean; file: string }> = [
  { match: (n) => n === 'astolfo', file: 'Astolfo.png' },
  { match: (n) => n === 'bocchi', file: 'Bocchi.png' },
  { match: (n) => n.includes('cheng xiaoshi'), file: 'Cheng Xiaoshi.png' },
  { match: (n) => n === 'jaehwan', file: 'Jaehwan.png' },
  { match: (n) => n === 'karna', file: 'Karna.png' },
  { match: (n) => n === 'kashimo', file: 'Kashimo.png' },
  { match: (n) => n.includes('killua'), file: 'Killua.png' },
  { match: (n) => n.includes('mokjin'), file: 'Mokjin.png' },
  { match: (n) => n === 'raiden', file: 'Raiden.png' },
  { match: (n) => n.includes('sephiroth'), file: 'Sephiroth.png' },
  {
    match: (n) => n.includes('tesla') || n.includes('master of progress'),
    file: 'Tesla.png',
  },
  { match: (n) => n === 'yato', file: 'Yato.png' },
];

export function getElementIcon(element?: string): string | null {
  if (!element) return null;
  return ELEMENT_ICONS[element.trim().toLowerCase()] ?? null;
}

export function getClassIcon(unitClass?: string): string | null {
  if (!unitClass) return null;
  return CLASS_ICONS[unitClass.trim().toLowerCase()] ?? null;
}

export function getLocalUnitImage(unitName?: string): string | null {
  if (!unitName) return null;
  const lower = unitName.trim().toLowerCase();
  const hit = UNIT_ICON_FILES.find((entry) => entry.match(lower));
  return hit ? `${BASE}assets/units/${encodeURIComponent(hit.file)}` : null;
}
