import React from 'react';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset02DeltaPillProps {
  value?: string;
  subtitle?: string;
  positive?: boolean;
}

export const Asset02DeltaPill: React.FC<Asset02DeltaPillProps> = ({
  value = '+Rp1,25 Jt',
  subtitle = 'Selisih bersih / bulan',
  positive = true,
}) => {
  const accent = positive ? COLORS.sage : COLORS.brown;
  const pts = positive ? '56,36 78,72 34,72' : '56,74 78,38 34,38';
  return (
    <AssetShell enterDirection="scale">
      <svg viewBox="0 0 380 110" width="380" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="4" width="372" height="102" rx="51" fill={COLORS.cream} stroke={accent} strokeWidth="5" />
        <polygon points={pts} fill={accent} />
        <text x="102" y="62" fontFamily={FONT_FAMILY} fontSize="36" fontWeight="800" fill={COLORS.navy}>{value}</text>
        <text x="102" y="90" fontFamily={FONT_FAMILY} fontSize="18" fill={COLORS.brown}>{subtitle}</text>
      </svg>
    </AssetShell>
  );
};
