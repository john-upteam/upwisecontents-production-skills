import React from 'react';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset11CashflowWaterfallProps {
  labels?: [string, string, string, string];
}

export const Asset11CashflowWaterfall: React.FC<Asset11CashflowWaterfallProps> = ({
  labels = ['Gaji', 'Rutin', 'Cicilan', 'Sisa'],
}) => (
  <AssetShell enterDirection="up">
    <svg viewBox="0 0 700 280" width="700" xmlns="http://www.w3.org/2000/svg">
      <rect width="700" height="280" rx="20" fill={COLORS.cream} />
      <rect x="60" y="50" width="120" height="170" rx="8" fill={COLORS.sage} />
      <rect x="215" y="50" width="120" height="90" rx="8" fill={COLORS.brown} />
      <rect x="370" y="140" width="120" height="40" rx="8" fill={COLORS.gold} />
      <rect x="525" y="180" width="120" height="40" rx="8" fill={COLORS.royalBlue} />
      <g fontFamily={FONT_FAMILY} fontSize="19" fontWeight="700" fill={COLORS.navy} textAnchor="middle">
        <text x="120" y="250">{labels[0]}</text>
        <text x="275" y="250">{labels[1]}</text>
        <text x="430" y="250">{labels[2]}</text>
        <text x="585" y="250">{labels[3]}</text>
      </g>
    </svg>
  </AssetShell>
);
