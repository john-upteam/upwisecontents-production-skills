import React from 'react';
import {COLORS} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export const Asset31CandlestickChart: React.FC = () => (
  <AssetShell enterDirection="up">
    <svg viewBox="0 0 640 280" width="640" xmlns="http://www.w3.org/2000/svg">
      <rect width="640" height="280" rx="20" fill={COLORS.navy} />
      <g strokeWidth="5" strokeLinecap="round">
        <line x1="100" y1="90" x2="100" y2="210" stroke={COLORS.sage} /><rect x="82" y="120" width="36" height="65" rx="6" fill={COLORS.sage} />
        <line x1="210" y1="110" x2="210" y2="230" stroke={COLORS.brown} /><rect x="192" y="140" width="36" height="55" rx="6" fill={COLORS.brown} />
        <line x1="320" y1="70" x2="320" y2="190" stroke={COLORS.sage} /><rect x="302" y="95" width="36" height="75" rx="6" fill={COLORS.sage} />
        <line x1="430" y1="55" x2="430" y2="155" stroke={COLORS.gold} /><rect x="412" y="75" width="36" height="50" rx="6" fill={COLORS.gold} />
        <line x1="540" y1="80" x2="540" y2="180" stroke={COLORS.brown} /><rect x="522" y="100" width="36" height="45" rx="6" fill={COLORS.brown} />
      </g>
    </svg>
  </AssetShell>
);
