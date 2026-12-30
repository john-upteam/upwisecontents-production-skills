import React from 'react';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset36ThermometerProps {
  label?: string;
}

export const Asset36Thermometer: React.FC<Asset36ThermometerProps> = ({label = '72%'}) => (
  <AssetShell enterDirection="scale">
    <svg viewBox="0 0 180 340" width="180" xmlns="http://www.w3.org/2000/svg">
      <rect x="68" y="30" width="44" height="220" rx="22" fill={COLORS.cream} stroke={COLORS.navy} strokeWidth="6" />
      <rect x="76" y="100" width="28" height="150" rx="14" fill={COLORS.gold} />
      <circle cx="90" cy="268" r="44" fill={COLORS.gold} stroke={COLORS.navy} strokeWidth="6" />
      <text x="90" y="276" textAnchor="middle" fontFamily={FONT_FAMILY} fontSize="22" fontWeight="800" fill={COLORS.navy}>{label}</text>
    </svg>
  </AssetShell>
);
