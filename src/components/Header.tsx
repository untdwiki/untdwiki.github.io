import { RefreshCw, Sparkles, Shield } from 'lucide-react';

interface HeaderProps {
  unitCount: number;
  loading: boolean;
  onRefresh: () => void;
  onGoHome: () => void;
}

export function Header({ unitCount, loading, onRefresh, onGoHome }: HeaderProps) {
  return (
    <header className="topbar">
      <div className="container topbar-inner">
        <button className="brand" onClick={onGoHome} type="button">
          <span className="brand-emblem" aria-hidden="true">
            <Sparkles size={18} />
          </span>
          <span className="brand-text">
            <span className="brand-title">UnNAMED TD</span>
            <span className="brand-sub">UNITS WIKI</span>
          </span>
        </button>

        <nav className="topbar-nav" aria-label="Primary">
          <button className="nav-pill active" onClick={onGoHome} type="button">
            <Shield size={15} />
            <span>Units</span>
            {unitCount > 0 && <span className="nav-count">{unitCount}</span>}
          </button>
        </nav>

        <div className="topbar-actions">
          <span className="live-badge" title="Synced live with Firebase">
            <span className="live-dot" />
            Live DB
          </span>
          <button
            className={`icon-btn ${loading ? 'spinning' : ''}`}
            onClick={onRefresh}
            disabled={loading}
            type="button"
            title="Refresh live unit data"
            aria-label="Refresh live unit data"
          >
            <RefreshCw size={16} />
          </button>
        </div>
      </div>
    </header>
  );
}
