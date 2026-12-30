import React from 'react';
import {COLORS} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset49ProgressDotsProps {
  total?: number;
  active?: number;
}

export const Asset49ProgressDots: React.FC<Asset49ProgressDotsProps> = ({total = 4, active = 2}) => {
  const step = 240 / Math.max(1, total - 1);
  return (
    <AssetShell enterDirection="up">
      <svg viewBox="0 0 320 60" width="320" xmlns="http://www.w3.org/2000/svg">
        <line x1="40" y1="30" x2="280" y2="30" stroke={COLORS.cream} strokeWidth="4" opacity="0.3" />
        {Array.from({length: total}).map((_, i) => (
          <circle
            key={i}
            cx={40 + i * step}
            cy="30"
            r={i === active ? 16 : 12}
            fill={i < active ? COLORS.sage : i === active ? COLORS.gold : COLORS.navy}
            stroke={COLORS.cream}
            strokeWidth={i >= active ? 3 : 0}
          />
        ))}
      </svg>
    </AssetShell>
  );
};
