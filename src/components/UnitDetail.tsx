import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Crown,
  Layers,
  Share2,
  Check,
  Coins,
  Tag,
  Zap,
} from 'lucide-react';
import type { WikiUnit } from '../types/wiki';
import { getRarityTheme, getElementTheme, getClassColor } from '../utils/rarities';
import { getClassIcon, getElementIcon } from '../utils/assets';
import { cleanText, extractUnitForms, parseFormTag } from '../utils/format';
import { UnitAvatar } from './UnitAvatar';
import { SkillCard } from './SkillCard';

interface UnitDetailProps {
  unit: WikiUnit;
  onBack: () => void;
  onSelectTag: (tag: string) => void;
}

export function UnitDetail({ unit, onBack, onSelectTag }: UnitDetailProps) {
  const [selectedForm, setSelectedForm] = useState<string>('ALL');
  const [activeMechanicTab, setActiveMechanicTab] = useState<number>(0);
  const [copied, setCopied] = useState(false);

  const rarity = getRarityTheme(unit.Rarity);

  const activeProfile =
    selectedForm !== 'ALL' ? unit.FormProfiles?.[selectedForm] : undefined;
  const displayClass = activeProfile?.Class ?? unit.Class;
  const displayElements =
    activeProfile?.Elements && activeProfile.Elements.length > 0
      ? activeProfile.Elements
      : unit.Elements ?? [];
  const formSubtitle = activeProfile?.Subtitle;

  const classColor = getClassColor(displayClass);
  const classIcon = getClassIcon(displayClass);

  const forms = useMemo(
    () => extractUnitForms(unit.Passives, unit.Abilities),
    [unit.Passives, unit.Abilities]
  );

  const filteredPassives = useMemo(() => {
    const list = unit.Passives ?? [];
    if (selectedForm === 'ALL') return list;
    return list.filter((s) => {
      const { form } = parseFormTag(s.Name);
      return !form || form === selectedForm;
    });
  }, [unit.Passives, selectedForm]);

  const filteredAbilities = useMemo(() => {
    const list = unit.Abilities ?? [];
    if (selectedForm === 'ALL') return list;
    return list.filter((s) => {
      const { form } = parseFormTag(s.Name);
      return !form || form === selectedForm;
    });
  }, [unit.Abilities, selectedForm]);

  const specialMechanics = unit.SpecialMechanics ?? [];

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location.href).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <div className="vg-detail">
      <div className="vg-detail-nav">
        <button type="button" className="vg-nav-btn" onClick={onBack}>
          <ArrowLeft size={15} />
          Unit List
        </button>

        {forms.length > 0 && (
          <div className="vg-form-switcher" role="tablist" aria-label="Unit forms">
            <button
              type="button"
              className={`vg-form-pill ${selectedForm === 'ALL' ? 'active' : ''}`}
              onClick={() => setSelectedForm('ALL')}
            >
              All Forms
            </button>
            {forms.map((form) => (
              <button
                key={form}
                type="button"
                className={`vg-form-pill ${selectedForm === form ? 'active' : ''}`}
                onClick={() => setSelectedForm(form)}
              >
                {form}
              </button>
            ))}
          </div>
        )}

        <button type="button" className="vg-nav-btn" onClick={handleCopyLink}>
          {copied ? <Check size={14} /> : <Share2 size={14} />}
          {copied ? 'Copied' : 'Share'}
        </button>
      </div>

      {/* Main Vanguards-style Hero Card: Left Portrait + Right Title/Rarity/Elements & Scrollable Passives */}
      <section className="vg-panel vg-hero-card">
        <div className="vg-hero-left">
          <div
            className="vg-hero-portrait-wrap"
            style={{
              ['--tile-color' as string]: rarity.color,
              ['--tile-glow' as string]: rarity.glow,
              ['--tile-gradient' as string]: rarity.gradient,
            }}
          >
            <UnitAvatar
              name={unit.Name}
              rarity={unit.Rarity}
              elements={unit.Elements}
              image={unit.Image}
              size="hero"
            />
          </div>

          <div className="vg-hero-tags">
            {(unit.Tags ?? []).map((tag) => (
              <button
                key={tag}
                type="button"
                className="vg-tag-chip"
                onClick={() => onSelectTag(tag)}
                title={`Filter by ${tag}`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="vg-hero-right">
          <h1
            className="vg-hero-title"
            style={{ backgroundImage: rarity.gradient }}
          >
            {unit.Name}
          </h1>

          {formSubtitle && <div className="vg-form-subtitle">{formSubtitle}</div>}

          <div className="vg-hero-subtitle-row">
            <span
              className="vg-hero-rarity"
              style={{ backgroundImage: rarity.gradient }}
            >
              {unit.Rarity}
            </span>
            <span className="vg-hero-sep">•</span>
            <span className="vg-hero-class" style={{ color: classColor }}>
              {classIcon && (
                <img
                  src={classIcon}
                  alt=""
                  aria-hidden="true"
                  className="vg-inline-icon"
                />
              )}
              {displayClass}
            </span>
          </div>

          <div className="vg-hero-elements">
            {displayElements.map((el) => {
              const et = getElementTheme(el);
              const elIcon = getElementIcon(el);
              return (
                <span key={el} className="vg-el-inline" style={{ color: et.color }}>
                  {elIcon ? (
                    <img
                      src={elIcon}
                      alt=""
                      aria-hidden="true"
                      className="vg-inline-icon"
                    />
                  ) : (
                    <span aria-hidden="true">{et.symbol}</span>
                  )}{' '}
                  {el}
                </span>
              );
            })}
          </div>

          {filteredPassives.length > 0 && (
            <div className="vg-passives-scroll">
              {filteredPassives.map((passive, idx) => (
                <SkillCard
                  key={`${passive.Name}-${idx}`}
                  skill={passive}
                  kind="passive"
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Leader Skill Card */}
      {unit.LeaderSkill && (
        <section className="vg-panel vg-section-card">
          <div className="vg-section-header">
            <Crown size={18} className="vg-sec-icon vg-sec-icon--gold" />
            <h2>Leader Skill</h2>
            <span className="vg-leader-badge">{unit.LeaderSkill.Name}</span>
          </div>

          <div className="vg-leader-list">
            {(unit.LeaderSkill.Buffs ?? []).map((buff, idx) => {
              const colonIdx = buff.indexOf(':');
              const target = colonIdx > -1 ? buff.slice(0, colonIdx) : '';
              const effect = colonIdx > -1 ? buff.slice(colonIdx + 1).trim() : buff;
              return (
                <div key={idx} className="vg-leader-row">
                  {target && <span className="vg-leader-target">{target}</span>}
                  <span className="vg-leader-effect">{effect}</span>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Active Abilities Card */}
      {filteredAbilities.length > 0 && (
        <section className="vg-panel vg-section-card">
          <div className="vg-section-header">
            <Zap size={18} className="vg-sec-icon vg-sec-icon--cyan" />
            <h2>Active Abilities</h2>
          </div>

          <div className="vg-abilities-list">
            {filteredAbilities.map((ability, idx) => (
              <SkillCard
                key={`${ability.Name}-${idx}`}
                skill={ability}
                kind="ability"
              />
            ))}
          </div>
        </section>
      )}

      {/* Special Mechanics Card */}
      {specialMechanics.length > 0 && (
        <section className="vg-panel vg-section-card">
          <div className="vg-section-header">
            <Layers size={18} className="vg-sec-icon vg-sec-icon--purple" />
            <h2>Special Mechanics</h2>
          </div>

          {specialMechanics.length > 1 && (
            <div className="vg-mech-tabs">
              {specialMechanics.map((cat, idx) => (
                <button
                  key={cat.Category}
                  type="button"
                  className={`vg-mech-tab ${activeMechanicTab === idx ? 'active' : ''}`}
                  onClick={() => setActiveMechanicTab(idx)}
                >
                  {cleanText(cat.Category)}
                  <span className="vg-mech-count">{cat.Items?.length ?? 0}</span>
                </button>
              ))}
            </div>
          )}

          {specialMechanics[activeMechanicTab] && (
            <div>
              {specialMechanics.length === 1 && (
                <h3 className="vg-mech-heading">
                  {cleanText(specialMechanics[0].Category)}
                </h3>
              )}
              <div className="vg-mech-grid">
                {(specialMechanics[activeMechanicTab].Items ?? []).map((item, idx) => (
                  <div key={`${item.Name}-${idx}`} className="vg-mech-card">
                    <div className="vg-skill-head">
                      <h4 className="vg-skill-title">{cleanText(item.Name)}</h4>
                      <div className="vg-skill-pills">
                        {item.Type && (
                          <span className="vg-pill vg-pill--type">
                            <Tag size={11} />
                            {item.Type}
                          </span>
                        )}
                        {item.Cost && (
                          <span className="vg-pill vg-pill--cost">
                            <Coins size={11} />
                            {item.Cost}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="vg-skill-body">
                      {cleanText(item.Description)
                        .split('\n')
                        .map((line, lIdx) =>
                          line.trim() ? (
                            <p key={lIdx} className="vg-desc-line">
                              {line.trim()}
                            </p>
                          ) : (
                            <div key={lIdx} className="vg-desc-spacer" />
                          )
                        )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
