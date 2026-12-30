import React from 'react';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset40AssetPyramidProps {
  layers?: [string, string, string];
}

export const Asset40AssetPyramid: React.FC<Asset40AssetPyramidProps> = ({
  layers = ['Agresif', 'Bertumbuh', 'Arus Kas & Proteksi'],
}) => (
  <AssetShell enterDirection="up">
    <svg viewBox="0 0 560 320" width="560" xmlns="http://www.w3.org/2000/svg">
      <polygon points="280,25 365,115 195,115" fill={COLORS.gold} />
      <polygon points="185,125 375,125 445,210 115,210" fill={COLORS.royalBlue} />
      <polygon points="105,220 455,220 520,300 40,300" fill={COLORS.sage} />
      <g fontFamily={FONT_FAMILY} fontSize="22" fontWeight="800" textAnchor="middle">
        <text x="280" y="96" fill={COLORS.navy}>{layers[0]}</text>
        <text x="280" y="176" fill={COLORS.cream}>{layers[1]}</text>
        <text x="280" y="268" fill={COLORS.cream}>{layers[2]}</text>
      </g>
    </svg>
  </AssetShell>
);
