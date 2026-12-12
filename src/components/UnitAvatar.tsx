import { useEffect, useState } from 'react';
import { getRarityTheme, getElementTheme } from '../utils/rarities';
import { getUnitInitials, isValidImageUrl } from '../utils/format';
import { getElementIcon, getLocalUnitImage } from '../utils/assets';

interface UnitAvatarProps {
  name: string;
  rarity: string;
  elements?: string[];
  image?: string;
  size?: 'card' | 'hero';
}

export function UnitAvatar({
  name,
  rarity,
  elements = [],
  image,
  size = 'card',
}: UnitAvatarProps) {
  const localSrc = getLocalUnitImage(name);
  const remoteSrc = isValidImageUrl(image) ? image!.trim() : null;
  const candidates = [localSrc, remoteSrc].filter(Boolean) as string[];

  const [srcIndex, setSrcIndex] = useState(0);

  useEffect(() => {
    setSrcIndex(0);
  }, [name, image]);

  const rarityTheme = getRarityTheme(rarity);
  const primaryElName = elements[0];
  const primaryEl = primaryElName ? getElementTheme(primaryElName) : null;
  const primaryElIcon = primaryElName ? getElementIcon(primaryElName) : null;
  const activeSrc = candidates[srcIndex] ?? null;

  return (
    <div
      className={`unit-avatar unit-avatar--${size}`}
      style={{
        ['--rarity-color' as string]: rarityTheme.color,
        ['--rarity-gradient' as string]: rarityTheme.gradient,
      }}
    >
      {activeSrc ? (
        <img
          src={activeSrc}
          alt={name}
          loading="lazy"
          onError={() => setSrcIndex((idx) => idx + 1)}
          className="unit-avatar-img"
        />
      ) : (
        <div className="unit-avatar-fallback">
          <div className="unit-avatar-orb" />
          <span className="unit-avatar-initials">{getUnitInitials(name)}</span>
          {primaryElIcon ? (
            <img
              src={primaryElIcon}
              alt=""
              aria-hidden="true"
              className="unit-avatar-el-img"
            />
          ) : (
            primaryEl && (
              <span
                className="unit-avatar-el-mark"
                style={{ color: primaryEl.color }}
                aria-hidden="true"
              >
                {primaryEl.symbol}
              </span>
            )
          )}
        </div>
      )}
    </div>
  );
}
