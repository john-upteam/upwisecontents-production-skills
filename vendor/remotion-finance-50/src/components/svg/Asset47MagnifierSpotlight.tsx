import React from 'react';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset47MagnifierSpotlightProps {
  label?: string;
}

export const Asset47MagnifierSpotlight: React.FC<Asset47MagnifierSpotlightProps> = ({label = 'FOKUS'}) => (
  <AssetShell enterDirection="scale">
    <svg viewBox="0 0 260 260" width="260" xmlns="http://www.w3.org/2000/svg">
      <circle cx="110" cy="110" r="78" fill={COLORS.gold} fillOpacity="0.2" stroke={COLORS.gold} strokeWidth="12" />
      <line x1="168" y1="168" x2="232" y2="232" stroke={COLORS.navy} strokeWidth="18" strokeLinecap="round" />
      <text x="110" y="120" textAnchor="middle" fontFamily={FONT_FAMILY} fontSize="26" fontWeight="900" fill={COLORS.cream}>{label}</text>
    </svg>
  </AssetShell>
);
