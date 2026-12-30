import React from 'react';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset17FinancialBucketProps {
  label?: string;
}

export const Asset17FinancialBucket: React.FC<Asset17FinancialBucketProps> = ({label = '65%'}) => (
  <AssetShell enterDirection="scale">
    <svg viewBox="0 0 240 240" width="240" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 70 L70 205 Q120 220 170 205 L190 70 Z" fill={COLORS.navy} stroke={COLORS.cream} strokeWidth="6" />
      <path d="M62 135 L70 202 Q120 216 170 202 L178 135 Z" fill={COLORS.gold} />
      <ellipse cx="120" cy="70" rx="70" ry="18" fill={COLORS.royalBlue} stroke={COLORS.cream} strokeWidth="6" />
      <text x="120" y="178" textAnchor="middle" fontFamily={FONT_FAMILY} fontSize="24" fontWeight="800" fill={COLORS.navy}>{label}</text>
    </svg>
  </AssetShell>
);
