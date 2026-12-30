import React from 'react';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset09StackedBarProps {
  labels?: [string, string, string];
}

export const Asset09StackedBar: React.FC<Asset09StackedBarProps> = ({
  labels = ['50% Kebutuhan', '30% Gaya', '20% Simpan'],
}) => (
  <AssetShell enterDirection="up">
    <svg viewBox="0 0 700 110" width="700" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="20" width="340" height="58" rx="10" fill={COLORS.navy} />
      <rect x="356" y="20" width="204" height="58" rx="10" fill={COLORS.gold} />
      <rect x="566" y="20" width="124" height="58" rx="10" fill={COLORS.sage} />
      <g fontFamily={FONT_FAMILY} fontSize="21" fontWeight="700" textAnchor="middle">
        <text x="180" y="57" fill={COLORS.cream}>{labels[0]}</text>
        <text x="458" y="57" fill={COLORS.navy}>{labels[1]}</text>
        <text x="628" y="57" fill={COLORS.cream}>{labels[2]}</text>
      </g>
    </svg>
  </AssetShell>
);
