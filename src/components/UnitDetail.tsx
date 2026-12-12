import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Crown,
  Sparkles,
  Zap,
  Layers,
  Share2,
  Check,
  Coins,
  Tag,
} from 'lucide-react';
import type { WikiUnit } from '../types/wiki';
import { getRarityTheme, getElementTheme, getClassColor } from '../utils/rarities';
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
  const classColor = getClassColor(unit.Class);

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
    <div className="detail-page">
      <div className="detail-topbar">
        <button type="button" className="back-btn" onClick={onBack}>
          <ArrowLeft size={16} />
          Back to All Units
        </button>

        <button type="button" className="share-btn" onClick={handleCopyLink}>
          {copied ? <Check size={15} /> : <Share2 size={15} />}
          {copied ? 'Link Copied!' : 'Share Unit'}
        </button>
      </div>

      {/* Hero Banner */}
      <section
        className={`detail-hero ${rarity.isPrismatic ? 'detail-hero--prismatic' : ''}`}
        style={{
          ['--rarity-color' as string]: rarity.color,
          ['--rarity-border' as string]: rarity.border,
          ['--rarity-glow' as string]: rarity.glow,
          ['--rarity-gradient' as string]: rarity.gradient,
        }}
      >
        <div className="detail-hero-glow" />

        <div className="detail-hero-inner">
          <UnitAvatar
            name={unit.Name}
            rarity={unit.Rarity}
            elements={unit.Elements}
            image={unit.Image}
            size="hero"
          />

          <div className="detail-hero-info">
            <div className="detail-hero-badges">
              <span
                className={`rarity-pill rarity-pill--lg ${
                  rarity.isPrismatic ? 'rarity-pill--prismatic' : ''
                }`}
                style={{
                  color: rarity.color,
                  background: rarity.bg,
                  borderColor: rarity.border,
                }}
              >
                {unit.Rarity}
              </span>
              <span
                className="class-pill class-pill--lg"
                style={{ color: classColor, borderColor: `${classColor}55` }}
              >
                {unit.Class}
              </span>
              {(unit.Elements ?? []).map((el) => {
                const et = getElementTheme(el);
                return (
                  <span
                    key={el}
                    className="element-chip element-chip--lg"
                    style={{ color: et.color, background: et.bg, borderColor: et.border }}
                  >
                    <span aria-hidden="true">{et.symbol}</span> {el}
                  </span>
                );
              })}
            </div>

            <h1 className="detail-unit-name">{unit.Name}</h1>

            <div className="detail-tags">
              {(unit.Tags ?? []).map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className="tag-chip tag-chip--clickable"
                  onClick={() => onSelectTag(tag)}
                  title={`Filter units by "${tag}"`}
                >
                  #{tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leader Skill */}
      {unit.LeaderSkill && (
        <section className="wiki-section leader-panel">
          <div className="section-heading">
            <Crown size={18} className="section-icon section-icon--gold" />
            <h2>Leader Skill</h2>
            <span className="leader-skill-name">{unit.LeaderSkill.Name}</span>
          </div>

          <div className="leader-buffs">
            {(unit.LeaderSkill.Buffs ?? []).map((buff, idx) => {
              const colonIdx = buff.indexOf(':');
              const target = colonIdx > -1 ? buff.slice(0, colonIdx) : '';
              const effect = colonIdx > -1 ? buff.slice(colonIdx + 1).trim() : buff;
              return (
                <div key={idx} className="leader-buff-card">
                  {target && <span className="leader-buff-target">{target}</span>}
                  <span className="leader-buff-effect">{effect}</span>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Multi-form selector if unit has phases/forms */}
      {forms.length > 0 && (
        <div className="form-tabs-bar" role="tablist" aria-label="Unit forms">
          <span className="form-tabs-label">
            <Layers size={15} />
            Forms / Phases:
          </span>
          <button
            type="button"
            className={`form-tab ${selectedForm === 'ALL' ? 'active' : ''}`}
            onClick={() => setSelectedForm('ALL')}
          >
            All Forms
          </button>
          {forms.map((form) => (
            <button
              key={form}
              type="button"
              className={`form-tab ${selectedForm === form ? 'active' : ''}`}
              onClick={() => setSelectedForm(form)}
            >
              {form}
            </button>
          ))}
        </div>
      )}

      {/* Passives */}
      {filteredPassives.length > 0 && (
        <section className="wiki-section">
          <div className="section-heading">
            <Sparkles size={18} className="section-icon section-icon--cyan" />
            <h2>Passives</h2>
            <span className="section-count">{filteredPassives.length}</span>
          </div>
          <div className="skills-grid">
            {filteredPassives.map((p, idx) => (
              <SkillCard key={`${p.Name}-${idx}`} skill={p} kind="passive" />
            ))}
          </div>
        </section>
      )}

      {/* Abilities */}
      {filteredAbilities.length > 0 && (
        <section className="wiki-section">
          <div className="section-heading">
            <Zap size={18} className="section-icon section-icon--amber" />
            <h2>Abilities</h2>
            <span className="section-count">{filteredAbilities.length}</span>
          </div>
          <div className="skills-grid">
            {filteredAbilities.map((a, idx) => (
              <SkillCard key={`${a.Name}-${idx}`} skill={a} kind="ability" />
            ))}
          </div>
        </section>
      )}

      {/* Special Mechanics */}
      {specialMechanics.length > 0 && (
        <section className="wiki-section">
          <div className="section-heading">
            <Layers size={18} className="section-icon section-icon--purple" />
            <h2>Special Mechanics</h2>
            <span className="section-count">{specialMechanics.length}</span>
          </div>

          {specialMechanics.length > 1 && (
            <div className="mechanic-tabs">
              {specialMechanics.map((cat, idx) => (
                <button
                  key={cat.Category}
                  type="button"
                  className={`mechanic-tab ${activeMechanicTab === idx ? 'active' : ''}`}
                  onClick={() => setActiveMechanicTab(idx)}
                >
                  {cleanText(cat.Category)}
                  <span className="mechanic-tab-count">{cat.Items?.length ?? 0}</span>
                </button>
              ))}
            </div>
          )}

          {specialMechanics[activeMechanicTab] && (
            <div className="mechanic-panel">
              {specialMechanics.length === 1 && (
                <h3 className="mechanic-cat-title">
                  {cleanText(specialMechanics[0].Category)}
                </h3>
              )}
              <div className="mechanic-grid">
                {(specialMechanics[activeMechanicTab].Items ?? []).map((item, idx) => (
                  <div key={`${item.Name}-${idx}`} className="mechanic-card">
                    <div className="mechanic-card-head">
                      <h4>{cleanText(item.Name)}</h4>
                      <div className="skill-meta-pills">
                        {item.Type && (
                          <span className="skill-pill skill-pill--type">
                            <Tag size={12} />
                            {item.Type}
                          </span>
                        )}
                        {item.Cost && (
                          <span className="skill-pill skill-pill--cost">
                            <Coins size={12} />
                            {item.Cost}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="mechanic-desc">
                      {cleanText(item.Description)
                        .split('\n')
                        .map((line, lIdx) =>
                          line.trim() ? (
                            <p key={lIdx}>{line.trim()}</p>
                          ) : (
                            <div key={lIdx} className="desc-spacer" />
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
