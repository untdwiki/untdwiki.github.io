import type { UnitSkill } from '../types/wiki';

/**
 * Strips broken '?' / '??' emoji placeholders produced by non-UTF8 Luau saves.
 */
export function cleanText(text: string | undefined): string {
  if (!text) return '';
  return text
    .replace(/^\?+\s+/gm, '')
    .replace(/([:\n])\s*\?+\s+/g, '$1 ')
    .trim();
}

export interface ParsedSkillForm {
  form: string | null;
  cleanName: string;
}

/**
 * Extracts multi-form tags such as "[Phase 1] ...", "[Itadori] ...", "[Sukuna] ...".
 */
export function parseFormTag(skillName: string): ParsedSkillForm {
  const cleaned = cleanText(skillName);
  const match = cleaned.match(/^\[([^\]]+)\]\s*(.+)$/);
  if (match) {
    return {
      form: match[1].trim(),
      cleanName: match[2].trim(),
    };
  }
  return {
    form: null,
    cleanName: cleaned,
  };
}

/**
 * Collects all distinct form names present across a unit's passives and abilities.
 */
export function extractUnitForms(
  passives: UnitSkill[] = [],
  abilities: UnitSkill[] = []
): string[] {
  const forms: string[] = [];
  const seen = new Set<string>();
  for (const skill of [...passives, ...abilities]) {
    const { form } = parseFormTag(skill.Name);
    if (form && !seen.has(form)) {
      seen.add(form);
      forms.push(form);
    }
  }
  return forms;
}

export function getUnitInitials(name: string): string {
  const cleaned = name.replace(/\([^)]*\)/g, '').trim();
  const words = cleaned.split(/[\s&-]+/).filter(Boolean);
  if (words.length === 0) return '?';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

export function isValidImageUrl(url?: string): boolean {
  if (!url) return false;
  return /^https?:\/\/.+/i.test(url.trim());
}

export function toUnitSlug(name: string): string {
  return encodeURIComponent(name);
}

export function fromUnitSlug(slug: string): string {
  try {
    return decodeURIComponent(slug);
  } catch {
    return slug;
  }
}
