import { Search, X, SlidersHorizontal } from 'lucide-react';
import { getRarityTheme, getElementTheme } from '../utils/rarities';

export type SortMode = 'rarity' | 'name-asc' | 'name-desc' | 'skills';

interface FilterBarProps {
  search: string;
  onSearchChange: (v: string) => void;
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
  search,
  onSearchChange,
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
  const hasFilters =
    Boolean(search.trim()) ||
    selectedRarity !== 'ALL' ||
    selectedClass !== 'ALL' ||
    selectedElement !== 'ALL' ||
    selectedTag !== 'ALL';

  return (
    <section className="filter-panel" aria-label="Unit filters">
      <div className="filter-top-row">
        <div className="search-box">
          <Search size={17} className="search-icon" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search units, passives, abilities, leader skills, tags..."
            className="search-input"
            aria-label="Search units"
          />
          {search && (
            <button
              type="button"
              className="search-clear"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
            >
              <X size={15} />
            </button>
          )}
        </div>

        <div className="filter-selects">
          <select
            className="filter-select"
            value={selectedClass}
            onChange={(e) => onClassChange(e.target.value)}
            aria-label="Filter by class"
          >
            <option value="ALL">All Classes</option>
            {classes.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            className="filter-select"
            value={selectedElement}
            onChange={(e) => onElementChange(e.target.value)}
            aria-label="Filter by element"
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

          <select
            className="filter-select"
            value={selectedTag}
            onChange={(e) => onTagChange(e.target.value)}
            aria-label="Filter by tag"
          >
            <option value="ALL">All Tags</option>
            {tags.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>

          <select
            className="filter-select"
            value={sortMode}
            onChange={(e) => onSortChange(e.target.value as SortMode)}
            aria-label="Sort units"
          >
            <option value="rarity">Sort: Rarity</option>
            <option value="name-asc">Sort: Name A–Z</option>
            <option value="name-desc">Sort: Name Z–A</option>
            <option value="skills">Sort: Most Skills</option>
          </select>
        </div>
      </div>

      <div className="filter-bottom-row">
        <div className="rarity-tabs" role="tablist" aria-label="Filter by rarity">
          <button
            type="button"
            className={`rarity-tab ${selectedRarity === 'ALL' ? 'active' : ''}`}
            onClick={() => onRarityChange('ALL')}
          >
            All Rarities
          </button>
          {rarities.map((r) => {
            const theme = getRarityTheme(r);
            const active = selectedRarity === r;
            return (
              <button
                key={r}
                type="button"
                className={`rarity-tab ${active ? 'active' : ''}`}
                onClick={() => onRarityChange(active ? 'ALL' : r)}
                style={
                  active
                    ? {
                        color: theme.color,
                        background: theme.bg,
                        borderColor: theme.border,
                      }
                    : { ['--hover-color' as string]: theme.color }
                }
              >
                <span className="rarity-dot" style={{ background: theme.color }} />
                {r}
              </button>
            );
          })}
        </div>

        <div className="filter-status">
          <span className="result-count">
            <SlidersHorizontal size={13} />
            Showing <strong>{filteredCount}</strong> of {totalCount}
          </span>
          {hasFilters && (
            <button type="button" className="reset-btn" onClick={onReset}>
              <X size={13} />
              Reset
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
