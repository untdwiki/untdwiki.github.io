export const FIREBASE_WIKI_URL =
  'https://untd-3a925-default-rtdb.europe-west1.firebasedatabase.app/wiki.json';

export interface LeaderSkill {
  Name: string;
  Buffs?: string[];
}

export interface UnitSkill {
  Name: string;
  Description: string;
  Cooldown?: string;
  Type?: string;
  Cost?: string;
  Damage?: string;
  AditionalInfo?: string;
  AdditionalInfo?: string;
}

export interface SpecialMechanicItem {
  Name: string;
  Type?: string;
  Cost?: string;
  Description: string;
}

export interface SpecialMechanicCategory {
  Category: string;
  Items: SpecialMechanicItem[];
}

export interface FormProfile {
  Class?: string;
  Elements?: string[];
  Subtitle?: string;
}

export interface WikiUnit {
  Name: string;
  Class: string;
  Rarity: string;
  Elements: string[];
  Tags: string[];
  Image?: string;
  LeaderSkill?: LeaderSkill;
  Passives?: UnitSkill[];
  Abilities?: UnitSkill[];
  SpecialMechanics?: SpecialMechanicCategory[];
  FormProfiles?: Record<string, FormProfile>;
}

export type WikiDatabase = Record<string, WikiUnit>;
