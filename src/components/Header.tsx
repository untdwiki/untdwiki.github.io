import { RefreshCw, Search, X } from 'lucide-react';

interface HeaderProps {
  search: string;
  onSearchChange: (value: string) => void;
  unitCount: number;
  loading: boolean;
  onRefresh: () => void;
  onGoHome: () => void;
  isDetailView: boolean;
}

export function Header({
  search,
  onSearchChange,
  unitCount,
  loading,
  onRefresh,
  onGoHome,
  isDetailView,
}: HeaderProps) {
  const handleSearchInput = (value: string) => {
    onSearchChange(value);
    if (isDetailView && value.trim()) {
      onGoHome();
    }
  };

  return (
    <header className="vg-header">
      <div className="vg-header-inner">
        <button className="vg-brand" onClick={onGoHome} type="button">
          <span className="vg-brand-main">UnNAMED</span>
          <span className="vg-brand-sub">TD WIKI</span>
        </button>

        <div className="vg-search-wrap">
          <Search size={15} className="vg-search-icon" />
          <input
            type="text"
            value={search}
            onChange={(e) => handleSearchInput(e.target.value)}
            placeholder={`Search ${unitCount > 0 ? unitCount : ''} Units, Skills, Tags...`}
            className="vg-search-input"
            aria-label="Search UnNAMED TD Wiki"
          />
          {search && (
            <button
              type="button"
              className="vg-search-clear"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <div className="vg-header-right">
          <span className="vg-live-pill" title="Synced live from Firebase">
            <span className="vg-live-dot" />
            Live
          </span>
          <button
            type="button"
            className={`vg-icon-btn ${loading ? 'spinning' : ''}`}
            onClick={onRefresh}
            disabled={loading}
            title="Refresh live unit data"
            aria-label="Refresh live unit data"
          >
            <RefreshCw size={15} />
          </button>
        </div>
      </div>
    </header>
  );
}
