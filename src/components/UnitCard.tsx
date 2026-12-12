import { Crown, Sparkles, Zap, Layers } from 'lucide-react';
import type { WikiUnit } from '../types/wiki';
import { getRarityTheme, getElementTheme, getClassColor } from '../utils/rarities';
import { extractUnitForms } from '../utils/format';
import { UnitAvatar } from './UnitAvatar';

interface UnitCardProps {
  unit: WikiUnit;
  onSelect: (unitName: string) => void;
}

export function UnitCard({ unit, onSelect }: UnitCardProps) {
  const rarity = getRarityTheme(unit.Rarity);
  const classColor = getClassColor(unit.Class);
  const passivesCount = unit.Passives?.length ?? 0;
  const abilitiesCount = unit.Abilities?.length ?? 0;
  const specialCount = unit.SpecialMechanics?.length ?? 0;
  const forms = extractUnitForms(unit.Passives, unit.Abilities);

  return (
    <article
      className={`unit-card ${rarity.isPrismatic ? 'unit-card--prismatic' : ''}`}
      style={{
        ['--rarity-color' as string]: rarity.color,
        ['--rarity-border' as string]: rarity.border,
        ['--rarity-glow' as string]: rarity.glow,
        ['--rarity-gradient' as string]: rarity.gradient,
      }}
      onClick={() => onSelect(unit.Name)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(unit.Name);
        }
      }}
      role="button"
      tabIndex={0}
    >
      <div className="unit-card-accent" />

      <div className="unit-card-head">
        <UnitAvatar
          name={unit.Name}
          rarity={unit.Rarity}
          elements={unit.Elements}
          image={unit.Image}
          size="card"
        />

        <div className="unit-card-meta">
          <div className="unit-card-badges">
            <span
              className={`rarity-pill ${rarity.isPrismatic ? 'rarity-pill--prismatic' : ''}`}
              style={{
                color: rarity.color,
                background: rarity.bg,
                borderColor: rarity.border,
              }}
            >
              {unit.Rarity}
            </span>
            <span className="class-pill" style={{ color: classColor }}>
              {unit.Class}
            </span>
          </div>

          <h3 className="unit-card-name" title={unit.Name}>
            {unit.Name}
          </h3>

          <div className="element-row">
            {(unit.Elements ?? []).map((el) => {
              const et = getElementTheme(el);
              return (
                <span
                  key={el}
                  className="element-chip"
                  style={{ color: et.color, background: et.bg, borderColor: et.border }}
                >
                  <span aria-hidden="true">{et.symbol}</span> {el}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      {unit.LeaderSkill && (
        <div className="unit-card-leader">
          <div className="leader-mini-title">
            <Crown size={13} />
            <span>{unit.LeaderSkill.Name}</span>
          </div>
          {unit.LeaderSkill.Buffs && unit.LeaderSkill.Buffs.length > 0 && (
            <p className="leader-mini-buff">{unit.LeaderSkill.Buffs[0]}</p>
          )}
        </div>
      )}

      <div className="unit-card-tags">
        {(unit.Tags ?? []).slice(0, 4).map((tag) => (
          <span key={tag} className="tag-chip">
            {tag}
          </span>
        ))}
        {(unit.Tags?.length ?? 0) > 4 && (
          <span className="tag-chip tag-chip--more">+{unit.Tags.length - 4}</span>
        )}
      </div>

      <div className="unit-card-footer">
        <span className="stat-pill" title="Passives">
          <Sparkles size={13} />
          {passivesCount} Passive{passivesCount === 1 ? '' : 's'}
        </span>
        <span className="stat-pill" title="Abilities">
          <Zap size={13} />
          {abilitiesCount} Abilit{abilitiesCount === 1 ? 'y' : 'ies'}
        </span>
        {(forms.length > 0 || specialCount > 0) && (
          <span className="stat-pill stat-pill--special" title="Forms or Special Mechanics">
            <Layers size={13} />
            {forms.length > 0 ? `${forms.length} Forms` : 'Special'}
          </span>
        )}
      </div>
    </article>
  );
}
