import { Clock, Coins, Flame, Info, Tag } from 'lucide-react';
import type { UnitSkill } from '../types/wiki';
import { cleanText, parseFormTag } from '../utils/format';

interface SkillCardProps {
  skill: UnitSkill;
  kind: 'passive' | 'ability';
}

function renderFormattedText(raw: string) {
  const cleaned = cleanText(raw);
  const lines = cleaned.split('\n');

  return lines.map((line, idx) => {
    const trimmed = line.trim();
    if (!trimmed) {
      return <div key={idx} className="desc-spacer" />;
    }

    const isBullet = trimmed.startsWith('- ') || trimmed.startsWith('• ');
    const isHeading =
      !isBullet &&
      trimmed.endsWith(':') &&
      trimmed.length <= 48;

    const text = isBullet ? trimmed.slice(2).trim() : trimmed;

    // Highlight percentages, multipliers, durations (e.g. +150%, 3s, 5x, 200%)
    const parts = text.split(/([+-]?\d+(?:\.\d+)?%|\b\d+(?:\.\d+)?[sx]\b)/g);
    const rendered = parts.map((part, pIdx) =>
      /^([+-]?\d+(?:\.\d+)?%|\d+(?:\.\d+)?[sx])$/.test(part) ? (
        <span key={pIdx} className="num-highlight">
          {part}
        </span>
      ) : (
        <span key={pIdx}>{part}</span>
      )
    );

    if (isHeading) {
      return (
        <div key={idx} className="desc-heading">
          {rendered}
        </div>
      );
    }

    if (isBullet) {
      return (
        <div key={idx} className="desc-bullet">
          <span className="desc-bullet-dot" aria-hidden="true" />
          <span>{rendered}</span>
        </div>
      );
    }

    return (
      <p key={idx} className="desc-line">
        {rendered}
      </p>
    );
  });
}

export function SkillCard({ skill, kind }: SkillCardProps) {
  const { form, cleanName } = parseFormTag(skill.Name);
  const extraInfo = cleanText(skill.AditionalInfo || skill.AdditionalInfo);

  return (
    <div className={`skill-card skill-card--${kind}`}>
      <div className="skill-card-header">
        <div className="skill-title-group">
          {form && <span className="form-badge">{form}</span>}
          <h4 className="skill-name">{cleanName}</h4>
        </div>

        <div className="skill-meta-pills">
          {skill.Type && (
            <span className="skill-pill skill-pill--type">
              <Tag size={12} />
              {skill.Type}
            </span>
          )}
          {skill.Cooldown && (
            <span className="skill-pill skill-pill--cd">
              <Clock size={12} />
              {skill.Cooldown}s CD
            </span>
          )}
          {skill.Cost && (
            <span className="skill-pill skill-pill--cost">
              <Coins size={12} />
              {skill.Cost}
            </span>
          )}
          {skill.Damage && (
            <span className="skill-pill skill-pill--dmg">
              <Flame size={12} />
              {skill.Damage}
            </span>
          )}
        </div>
      </div>

      <div className="skill-desc">{renderFormattedText(skill.Description)}</div>

      {extraInfo && (
        <div className="skill-info-box">
          <Info size={15} className="skill-info-icon" />
          <div className="skill-info-content">
            {extraInfo.split('\n').map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
