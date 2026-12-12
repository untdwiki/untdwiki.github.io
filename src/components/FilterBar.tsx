import { useState } from 'react';
import { SlidersHorizontal, X, ChevronDown, ChevronUp } from 'lucide-react';
import { getElementTheme } from '../utils/rarities';

export type SortMode = 'rarity' | 'name-asc' | 'name-desc' | 'skills';

interface FilterBarProps {
  rarities: string[];
  selectedRarity: string;
  onRarityChange: (v: string) => void;
  classes: string[];
  selectedClass: string;
  onClassChange: (v: string) => void;
  elements: string[];
  selectedElement: string;
  onElementChange: (v: string) => void;
  tags: string[];
  selectedTag: string;
  onTagChange: (v: string) => void;
  sortMode: SortMode;
  onSortChange: (v: SortMode) => void;
  totalCount: number;
  filteredCount: number;
  onReset: () => void;
}

export function FilterBar({
  rarities,
  selectedRarity,
  onRarityChange,
  classes,
  selectedClass,
  onClassChange,
  elements,
  selectedElement,
  onElementChange,
  tags,
  selectedTag,
  onTagChange,
  sortMode,
  onSortChange,
  totalCount,
  filteredCount,
  onReset,
}: FilterBarProps) {
  const [open, setOpen] = useState(false);

  const activeFilterCount = [
    selectedRarity !== 'ALL',
    selectedClass !== 'ALL',
    selectedElement !== 'ALL',
    selectedTag !== 'ALL',
  ].filter(Boolean).length;

  return (
    <div className="vg-filter-bar">
      <div className="vg-filter-row">
        <div className="vg-filter-left">
          <button
            type="button"
            className={`vg-filter-trigger ${open || activeFilterCount > 0 ? 'active' : ''}`}
            onClick={() => setOpen((v) => !v)}
          >
            <SlidersHorizontal size={14} />
            <span>Unit Filter</span>
            {activeFilterCount > 0 && (
              <span className="vg-filter-badge">{activeFilterCount}</span>
            )}
            {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>

          {activeFilterCount > 0 && (
            <button type="button" className="vg-reset-pill" onClick={onReset}>
              <X size={13} />
              Reset
            </button>
          )}
        </div>

        <div className="vg-filter-right">
          <span className="vg-count-text">
            {filteredCount} / {totalCount} Units
          </span>
          <select
            className="vg-select vg-select--compact"
            value={sortMode}
            onChange={(e) => onSortChange(e.target.value as SortMode)}
            aria-label="Sort units"
          >
            <option value="rarity">Sort: Rarity</option>
            <option value="name-asc">Sort: A–Z</option>
            <option value="name-desc">Sort: Z–A</option>
            <option value="skills">Sort: Most Skills</option>
          </select>
        </div>
      </div>

      {open && (
        <div className="vg-filter-drawer">
          <label className="vg-filter-field">
            <span>Rarity</span>
            <select
              className="vg-select"
              value={selectedRarity}
              onChange={(e) => onRarityChange(e.target.value)}
            >
              <option value="ALL">All Rarities</option>
              {rarities.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </label>

          <label className="vg-filter-field">
            <span>Class</span>
            <select
              className="vg-select"
              value={selectedClass}
              onChange={(e) => onClassChange(e.target.value)}
            >
              <option value="ALL">All Classes</option>
              {classes.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>

          <label className="vg-filter-field">
            <span>Element</span>
            <select
              className="vg-select"
              value={selectedElement}
              onChange={(e) => onElementChange(e.target.value)}
            >
              <option value="ALL">All Elements</option>
              {elements.map((el) => {
                const et = getElementTheme(el);
                return (
                  <option key={el} value={el}>
                    {et.symbol} {el}
                  </option>
                );
              })}
            </select>
          </label>

          <label className="vg-filter-field">
            <span>Tag</span>
            <select
              className="vg-select"
              value={selectedTag}
              onChange={(e) => onTagChange(e.target.value)}
            >
              <option value="ALL">All Tags</option>
              {tags.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>
        </div>
      )}
    </div>
  );
}
