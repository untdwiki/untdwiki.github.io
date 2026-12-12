import { useState } from 'react';
import { getRarityTheme, getElementTheme } from '../utils/rarities';
import { getUnitInitials, isValidImageUrl } from '../utils/format';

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
  const [imgError, setImgError] = useState(false);
  const rarityTheme = getRarityTheme(rarity);
  const primaryEl = elements[0] ? getElementTheme(elements[0]) : null;
  const showImage = isValidImageUrl(image) && !imgError;

  return (
    <div
      className={`unit-avatar unit-avatar--${size}`}
      style={{
        ['--rarity-color' as string]: rarityTheme.color,
        ['--rarity-gradient' as string]: rarityTheme.gradient,
      }}
    >
      {showImage ? (
        <img
          src={image}
          alt={name}
          loading="lazy"
          onError={() => setImgError(true)}
          className="unit-avatar-img"
        />
      ) : (
        <div className="unit-avatar-fallback">
          <div className="unit-avatar-orb" />
          <span className="unit-avatar-initials">{getUnitInitials(name)}</span>
          {primaryEl && (
            <span
              className="unit-avatar-el-mark"
              style={{ color: primaryEl.color }}
              aria-hidden="true"
            >
              {primaryEl.symbol}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
