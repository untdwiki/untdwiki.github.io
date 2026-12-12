import { useCallback, useEffect, useMemo, useState } from 'react';
import { AlertCircle, ChevronUp, RefreshCw } from 'lucide-react';
import { FIREBASE_WIKI_URL, type WikiDatabase, type WikiUnit } from './types/wiki';
import { getRarityTheme } from './utils/rarities';
import { fromUnitSlug, toUnitSlug } from './utils/format';
import { normalizeUnits } from './utils/normalizeUnits';
import { Header } from './components/Header';
import { FilterBar, type SortMode } from './components/FilterBar';
import { UnitCard } from './components/UnitCard';
import { UnitDetail } from './components/UnitDetail';

function getUnitNameFromHash(): string | null {
  const hash = window.location.hash;
  const match = hash.match(/^#\/unit\/(.+)$/);
  return match ? fromUnitSlug(match[1]) : null;
}

export function App() {
  const [units, setUnits] = useState<WikiUnit[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedUnitName, setSelectedUnitName] = useState<string | null>(() =>
    getUnitNameFromHash()
  );

  // Filter state
  const [search, setSearch] = useState('');
  const [selectedRarity, setSelectedRarity] = useState('ALL');
  const [selectedClass, setSelectedClass] = useState('ALL');
  const [selectedElement, setSelectedElement] = useState('ALL');
  const [selectedTag, setSelectedTag] = useState('ALL');
  const [sortMode, setSortMode] = useState<SortMode>('rarity');

  const fetchUnits = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${FIREBASE_WIKI_URL}?t=${Date.now()}`, {
        cache: 'no-store',
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data: WikiDatabase | null = await res.json();
      setUnits(normalizeUnits(data ? Object.values(data) : []));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to load wiki database.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUnits();
  }, [fetchUnits]);

  useEffect(() => {
    const onHashChange = () => {
      setSelectedUnitName(getUnitNameFromHash());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateToUnit = useCallback((name: string) => {
    window.location.hash = `#/unit/${toUnitSlug(name)}`;
  }, []);

  const navigateHome = useCallback(() => {
    window.location.hash = '#/';
  }, []);

  const handleSelectTagFromDetail = useCallback(
    (tag: string) => {
      setSelectedTag(tag);
      setSelectedRarity('ALL');
      setSelectedClass('ALL');
      setSelectedElement('ALL');
      setSearch('');
      navigateHome();
    },
    [navigateHome]
  );

  const resetFilters = useCallback(() => {
    setSearch('');
    setSelectedRarity('ALL');
    setSelectedClass('ALL');
    setSelectedElement('ALL');
    setSelectedTag('ALL');
  }, []);

  const rarities = useMemo(() => {
    const unique = [...new Set(units.map((u) => u.Rarity).filter(Boolean))];
    return unique.sort((a, b) => getRarityTheme(b).rank - getRarityTheme(a).rank);
  }, [units]);

  const classes = useMemo(
    () => [...new Set(units.map((u) => u.Class).filter(Boolean))].sort(),
    [units]
  );

  const elements = useMemo(
    () => [...new Set(units.flatMap((u) => u.Elements ?? []).filter(Boolean))].sort(),
    [units]
  );

  const tags = useMemo(
    () => [...new Set(units.flatMap((u) => u.Tags ?? []).filter(Boolean))].sort(),
    [units]
  );

  const filteredUnits = useMemo(() => {
    const q = search.trim().toLowerCase();

    const list = units.filter((u) => {
      if (selectedRarity !== 'ALL' && u.Rarity !== selectedRarity) return false;
      if (selectedClass !== 'ALL' && u.Class !== selectedClass) return false;
      if (selectedElement !== 'ALL' && !(u.Elements ?? []).includes(selectedElement))
        return false;
      if (selectedTag !== 'ALL' && !(u.Tags ?? []).includes(selectedTag)) return false;

      if (!q) return true;

      const haystack = [
        u.Name,
        u.Class,
        u.Rarity,
        ...(u.Elements ?? []),
        ...(u.Tags ?? []),
        u.LeaderSkill?.Name ?? '',
        ...(u.LeaderSkill?.Buffs ?? []),
        ...(u.Passives ?? []).flatMap((p) => [p.Name, p.Description]),
        ...(u.Abilities ?? []).flatMap((a) => [a.Name, a.Description]),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });

    return [...list].sort((a, b) => {
      if (sortMode === 'name-asc') return a.Name.localeCompare(b.Name);
      if (sortMode === 'name-desc') return b.Name.localeCompare(a.Name);
      if (sortMode === 'skills') {
        const countA = (a.Passives?.length ?? 0) + (a.Abilities?.length ?? 0);
        const countB = (b.Passives?.length ?? 0) + (b.Abilities?.length ?? 0);
        return countB - countA || a.Name.localeCompare(b.Name);
      }
      const rankDiff =
        getRarityTheme(b.Rarity).rank - getRarityTheme(a.Rarity).rank;
      return rankDiff !== 0 ? rankDiff : a.Name.localeCompare(b.Name);
    });
  }, [
    units,
    search,
    selectedRarity,
    selectedClass,
    selectedElement,
    selectedTag,
    sortMode,
  ]);

  const activeUnit = useMemo(() => {
    if (!selectedUnitName) return null;
    return (
      units.find((u) => u.Name.toLowerCase() === selectedUnitName.toLowerCase()) ??
      null
    );
  }, [units, selectedUnitName]);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div className="vg-shell">
      <div className="vg-backdrop" aria-hidden="true" />

      <Header
        search={search}
        onSearchChange={setSearch}
        unitCount={units.length}
        loading={loading}
        onRefresh={fetchUnits}
        onGoHome={navigateHome}
        isDetailView={Boolean(activeUnit)}
      />

      <main className="vg-main">
        {loading && units.length === 0 ? (
          <div className="vg-panel vg-state-box">
            <div className="vg-spinner" />
            <p className="vg-state-title">Loading Units...</p>
          </div>
        ) : error && units.length === 0 ? (
          <div className="vg-panel vg-state-box vg-state-box--error">
            <AlertCircle size={32} />
            <p className="vg-state-title">Failed to load Firebase data</p>
            <p className="vg-state-sub">{error}</p>
            <button type="button" className="vg-btn-primary" onClick={fetchUnits}>
              <RefreshCw size={14} />
              Retry
            </button>
          </div>
        ) : activeUnit ? (
          <UnitDetail
            key={activeUnit.Name}
            unit={activeUnit}
            onBack={navigateHome}
            onSelectTag={handleSelectTagFromDetail}
          />
        ) : (
          <section className="vg-panel vg-list-panel">
            <FilterBar
              rarities={rarities}
              selectedRarity={selectedRarity}
              onRarityChange={setSelectedRarity}
              classes={classes}
              selectedClass={selectedClass}
              onClassChange={setSelectedClass}
              elements={elements}
              selectedElement={selectedElement}
              onElementChange={setSelectedElement}
              tags={tags}
              selectedTag={selectedTag}
              onTagChange={setSelectedTag}
              sortMode={sortMode}
              onSortChange={setSortMode}
              totalCount={units.length}
              filteredCount={filteredUnits.length}
              onReset={resetFilters}
            />

            {filteredUnits.length === 0 ? (
              <div className="vg-empty">
                <p>No units match your search or filters.</p>
                <button type="button" className="vg-btn-primary" onClick={resetFilters}>
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="vg-unit-grid" aria-label="Units list">
                {filteredUnits.map((unit) => (
                  <UnitCard
                    key={unit.Name}
                    unit={unit}
                    onSelect={navigateToUnit}
                  />
                ))}
              </div>
            )}
          </section>
        )}
      </main>

      {/* Vanguards-style floating bottom-left page ribbon */}
      <div className="vg-page-ribbon" aria-hidden="true">
        <span>{activeUnit ? activeUnit.Name : 'Unit List'}</span>
      </div>

      {/* Vanguards-style floating bottom-right back-to-top button */}
      <button
        type="button"
        className="vg-top-btn"
        onClick={scrollToTop}
        aria-label="Back to top"
        title="Back to top"
      >
        <ChevronUp size={18} />
      </button>
    </div>
  );
}

export default App;
