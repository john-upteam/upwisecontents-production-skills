import React from 'react';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset46YearBadgeProps {
  label?: string;
  value?: string;
}

export const Asset46YearBadge: React.FC<Asset46YearBadgeProps> = ({label = 'TAHUN', value = '2026'}) => (
  <AssetShell enterDirection="scale">
    <svg viewBox="0 0 280 120" width="280" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="4" width="272" height="112" rx="18" fill={COLORS.royalBlue} stroke={COLORS.gold} strokeWidth="5" />
      <text x="140" y="44" textAnchor="middle" fontFamily={FONT_FAMILY} fontSize="18" fontWeight="700" fill={COLORS.gold} letterSpacing="3">{label}</text>
      <text x="140" y="92" textAnchor="middle" fontFamily={FONT_FAMILY} fontSize="52" fontWeight="900" fill={COLORS.cream}>{value}</text>
    </svg>
  </AssetShell>
);
