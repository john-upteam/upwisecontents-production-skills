import React from 'react';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset14EconomicCycleRingProps {
  centerText?: string;
}

export const Asset14EconomicCycleRing: React.FC<Asset14EconomicCycleRingProps> = ({centerText = 'SIKLUS'}) => (
  <AssetShell enterDirection="scale">
    <svg viewBox="0 0 360 360" width="360" xmlns="http://www.w3.org/2000/svg">
      <circle cx="180" cy="180" r="120" fill="none" stroke={COLORS.royalBlue} strokeWidth="34" strokeDasharray="170 584" />
      <circle cx="180" cy="180" r="120" fill="none" stroke={COLORS.gold} strokeWidth="34" strokeDasharray="170 584" transform="rotate(90 180 180)" />
      <circle cx="180" cy="180" r="120" fill="none" stroke={COLORS.brown} strokeWidth="34" strokeDasharray="170 584" transform="rotate(180 180 180)" />
      <circle cx="180" cy="180" r="120" fill="none" stroke={COLORS.sage} strokeWidth="34" strokeDasharray="170 584" transform="rotate(270 180 180)" />
      <text x="180" y="188" textAnchor="middle" fontFamily={FONT_FAMILY} fontSize="24" fontWeight="800" fill={COLORS.cream}>{centerText}</text>
    </svg>
  </AssetShell>
);
