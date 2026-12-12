import { Clock, Coins, Flame, Info, Tag } from 'lucide-react';
import type { UnitSkill } from '../types/wiki';
import { cleanText, parseFormTag } from '../utils/format';

interface SkillCardProps {
  skill: UnitSkill;
  kind: 'passive' | 'ability';
}

const CONDITION_COLORS = ['#fb923c', '#2dd4bf', '#4ade80', '#c084fc'];

function renderFormattedText(raw: string) {
  const cleaned = cleanText(raw);
  const lines = cleaned.split('\n');
  let headingCount = 0;

  return lines.map((line, idx) => {
    const trimmed = line.trim();
    if (!trimmed) {
      return <div key={idx} className="vg-desc-spacer" />;
    }

    const isBullet = trimmed.startsWith('- ') || trimmed.startsWith('• ');
    const isHeading = !isBullet && trimmed.endsWith(':') && trimmed.length <= 54;
    const text = isBullet ? trimmed.slice(2).trim() : trimmed;

    const parts = text.split(/([+-]?\d+(?:\.\d+)?%|\b\d+(?:\.\d+)?[sx]\b)/g);
    const rendered = parts.map((part, pIdx) =>
      /^([+-]?\d+(?:\.\d+)?%|\d+(?:\.\d+)?[sx])$/.test(part) ? (
        <span key={pIdx} className="vg-num">
          {part}
        </span>
      ) : (
        <span key={pIdx}>{part}</span>
      )
    );

    if (isHeading) {
      const color = CONDITION_COLORS[headingCount % CONDITION_COLORS.length];
      headingCount += 1;
      return (
        <div key={idx} className="vg-desc-cond" style={{ color }}>
          {rendered}
        </div>
      );
    }

    if (isBullet) {
      return (
        <div key={idx} className="vg-desc-bullet">
          <span className="vg-bullet-dot" aria-hidden="true">
            •
          </span>
          <span>{rendered}</span>
        </div>
      );
    }

    return (
      <p key={idx} className="vg-desc-line">
        {rendered}
      </p>
    );
  });
}

export function SkillCard({ skill, kind }: SkillCardProps) {
  const { form, cleanName } = parseFormTag(skill.Name);
  const extraInfo = cleanText(skill.AditionalInfo || skill.AdditionalInfo);
  const hasMeta = Boolean(skill.Type || skill.Cooldown || skill.Cost || skill.Damage);

  return (
    <div className={`vg-skill-box vg-skill-box--${kind}`}>
      <div className="vg-skill-head">
        <div className="vg-skill-title-row">
          {form && <span className="vg-form-tag">{form}</span>}
          <h4 className="vg-skill-title">{cleanName}</h4>
        </div>

        {hasMeta && (
          <div className="vg-skill-pills">
            {skill.Type && (
              <span className="vg-pill vg-pill--type">
                <Tag size={11} />
                {skill.Type}
              </span>
            )}
            {skill.Cooldown && (
              <span className="vg-pill vg-pill--cd">
                <Clock size={11} />
                {skill.Cooldown}s
              </span>
            )}
            {skill.Cost && (
              <span className="vg-pill vg-pill--cost">
                <Coins size={11} />
                {skill.Cost}
              </span>
            )}
            {skill.Damage && (
              <span className="vg-pill vg-pill--dmg">
                <Flame size={11} />
                {skill.Damage}
              </span>
            )}
          </div>
        )}
      </div>

      <div className="vg-skill-body">{renderFormattedText(skill.Description)}</div>

      {extraInfo && (
        <div className="vg-info-note">
          <Info size={14} className="vg-info-note-icon" />
          <div>
            {extraInfo.split('\n').map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
