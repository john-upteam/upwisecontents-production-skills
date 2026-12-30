import React from 'react';
import {COLORS} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export const Asset15InflationDomino: React.FC = () => (
  <AssetShell enterDirection="up">
    <svg viewBox="0 0 640 200" width="640" xmlns="http://www.w3.org/2000/svg">
      <rect x="60" y="55" width="44" height="120" rx="8" fill={COLORS.gold} transform="rotate(26 82 175)" />
      <rect x="175" y="55" width="44" height="120" rx="8" fill={COLORS.royalBlue} transform="rotate(16 197 175)" />
      <rect x="290" y="55" width="44" height="120" rx="8" fill={COLORS.navy} transform="rotate(8 312 175)" />
      <rect x="405" y="55" width="44" height="120" rx="8" fill={COLORS.brown} />
      <rect x="520" y="55" width="44" height="120" rx="8" fill={COLORS.sage} />
    </svg>
  </AssetShell>
);
