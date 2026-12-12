import type { FormProfile, UnitSkill, WikiUnit } from '../types/wiki';
import { parseFormTag } from './format';

const EXCLUDED_UNIT_NAMES = new Set(['sahur300 & zaki']);

function tagSkills(skills: UnitSkill[] | undefined, formLabel: string): UnitSkill[] {
  return (skills ?? []).map((skill) => {
    const { form } = parseFormTag(skill.Name);
    return form ? skill : { ...skill, Name: `[${formLabel}] ${skill.Name}` };
  });
}

function uniqueStrings(lists: Array<string[] | undefined>): string[] {
  const out: string[] = [];
  const seen = new Set<string>();
  for (const list of lists) {
    for (const item of list ?? []) {
      if (item && !seen.has(item)) {
        seen.add(item);
        out.push(item);
      }
    }
  }
  return out;
}

function mergeTwoFormUnit(
  primary: WikiUnit,
  secondary: WikiUnit,
  mergedName: string,
  primaryFormLabel: string,
  secondaryFormLabel: string
): WikiUnit {
  const formProfiles: Record<string, FormProfile> = {
    [primaryFormLabel]: {
      Class: primary.Class,
      Elements: primary.Elements ?? [],
      Subtitle: primary.Name !== mergedName ? primary.Name : undefined,
    },
    [secondaryFormLabel]: {
      Class: secondary.Class,
      Elements: secondary.Elements ?? [],
      Subtitle: secondary.Name !== mergedName ? secondary.Name : undefined,
    },
  };

  return {
    ...primary,
    Name: mergedName,
    Elements: uniqueStrings([primary.Elements, secondary.Elements]),
    Tags: uniqueStrings([primary.Tags, secondary.Tags]),
    Passives: [
      ...tagSkills(primary.Passives, primaryFormLabel),
      ...tagSkills(secondary.Passives, secondaryFormLabel),
    ],
    Abilities: [
      ...tagSkills(primary.Abilities, primaryFormLabel),
      ...tagSkills(secondary.Abilities, secondaryFormLabel),
    ],
    SpecialMechanics: [
      ...(primary.SpecialMechanics ?? []),
      ...(secondary.SpecialMechanics ?? []),
    ],
    FormProfiles: {
      ...(primary.FormProfiles ?? {}),
      ...formProfiles,
    },
  };
}

/**
 * Normalizes raw Firebase units:
 * - Removes test/joke units (e.g. sahur300 & zaki)
 * - Combines multi-phase Sephiroth modules into one "Sephiroth" entry
 * - Combines Arthur Leywin + Grey into one multi-form "Arthur Leywin" entry
 * - Combines Will Serfort + Elfaria into one Duo "Will & Elfaria" entry
 */
export function normalizeUnits(rawUnits: WikiUnit[]): WikiUnit[] {
  const filtered = rawUnits.filter(
    (u) => u && u.Name && !EXCLUDED_UNIT_NAMES.has(u.Name.trim().toLowerCase())
  );

  const byLower = new Map<string, WikiUnit>();
  for (const u of filtered) {
    byLower.set(u.Name.trim().toLowerCase(), u);
  }

  const consumed = new Set<string>();
  const result: WikiUnit[] = [];

  // 1. Sephiroth phases (SOLDIER First Class + Jenova-Sephiroth + One-Winged Angel)
  const sephBase =
    byLower.get('sephiroth (soldier first class)') ?? byLower.get('sephiroth');
  const sephJenova = byLower.get('jenova-sephiroth');
  const sephOwa = byLower.get('sephiroth (one-winged angel)');

  if (sephBase) {
    consumed.add(sephBase.Name.trim().toLowerCase());
    if (sephJenova) consumed.add(sephJenova.Name.trim().toLowerCase());
    if (sephOwa) consumed.add(sephOwa.Name.trim().toLowerCase());

    const formProfiles: Record<string, FormProfile> = {
      'Phase 1': {
        Class: sephBase.Class || 'Force',
        Elements: sephBase.Elements ?? ['Dark'],
        Subtitle: 'SOLDIER First Class',
      },
      'Phase 2': {
        Class: sephJenova?.Class || 'Spirit',
        Elements: sephJenova?.Elements ?? sephBase.Elements ?? ['Dark'],
        Subtitle: 'Jenova-Sephiroth',
      },
      'Phase 3': {
        Class: sephOwa?.Class || 'Calamity',
        Elements: sephOwa?.Elements ?? sephBase.Elements ?? ['Dark'],
        Subtitle: 'One-Winged Angel',
      },
    };

    result.push({
      ...sephBase,
      Name: 'Sephiroth',
      Elements: uniqueStrings([
        sephBase.Elements,
        sephJenova?.Elements,
        sephOwa?.Elements,
      ]),
      Tags: uniqueStrings([sephBase.Tags, sephJenova?.Tags, sephOwa?.Tags]),
      FormProfiles: {
        ...(sephBase.FormProfiles ?? {}),
        ...formProfiles,
      },
    });
  }

  // 2. Arthur Leywin + Grey (multi-form)
  const arthur = byLower.get('arthur leywin');
  const grey = byLower.get('grey');
  if (arthur && grey) {
    consumed.add(arthur.Name.trim().toLowerCase());
    consumed.add(grey.Name.trim().toLowerCase());
    result.push(
      mergeTwoFormUnit(arthur, grey, 'Arthur Leywin', 'Arthur Leywin', 'Grey')
    );
  }

  // 3. Will Serfort + Elfaria (duo unit)
  const will = byLower.get('will serfort') ?? byLower.get('will');
  const elfaria = byLower.get('elfaria');
  if (will && elfaria) {
    consumed.add(will.Name.trim().toLowerCase());
    consumed.add(elfaria.Name.trim().toLowerCase());
    result.push(
      mergeTwoFormUnit(will, elfaria, 'Will & Elfaria', 'Will Serfort', 'Elfaria')
    );
  }

  // Remaining units untouched
  for (const u of filtered) {
    const key = u.Name.trim().toLowerCase();
    if (!consumed.has(key)) {
      result.push(u);
    }
  }

  return result;
}
