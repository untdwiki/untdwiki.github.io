import type { WikiUnit } from '../types/wiki';
import { getRarityTheme } from '../utils/rarities';
import { UnitAvatar } from './UnitAvatar';

interface UnitCardProps {
  unit: WikiUnit;
  onSelect: (unitName: string) => void;
}

export function UnitCard({ unit, onSelect }: UnitCardProps) {
  const rarity = getRarityTheme(unit.Rarity);

  return (
    <button
      type="button"
      className={`vg-unit-tile ${rarity.isPrismatic ? 'vg-unit-tile--prismatic' : ''}`}
      style={{
        ['--tile-color' as string]: rarity.color,
        ['--tile-border' as string]: rarity.border,
        ['--tile-glow' as string]: rarity.glow,
        ['--tile-gradient' as string]: rarity.gradient,
      }}
      onClick={() => onSelect(unit.Name)}
      title={`${unit.Name} (${unit.Rarity} • ${unit.Class})`}
    >
      <div className="vg-unit-frame">
        <UnitAvatar
          name={unit.Name}
          rarity={unit.Rarity}
          elements={unit.Elements}
          image={unit.Image}
          size="card"
        />
      </div>
      <span className="vg-unit-label">{unit.Name}</span>
    </button>
  );
}
