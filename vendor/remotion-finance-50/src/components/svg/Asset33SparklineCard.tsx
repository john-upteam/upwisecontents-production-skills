import React from 'react';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset33SparklineCardProps {
  ticker?: string;
  delta?: string;
}

export const Asset33SparklineCard: React.FC<Asset33SparklineCardProps> = ({ticker = 'IHSG', delta = '+1,45%'}) => (
  <AssetShell enterDirection="up">
    <svg viewBox="0 0 420 140" width="420" xmlns="http://www.w3.org/2000/svg">
      <rect width="420" height="140" rx="20" fill={COLORS.cream} />
      <text x="28" y="54" fontFamily={FONT_FAMILY} fontSize="22" fontWeight="700" fill={COLORS.navy}>{ticker}</text>
      <text x="28" y="98" fontFamily={FONT_FAMILY} fontSize="36" fontWeight="900" fill={COLORS.royalBlue}>{delta}</text>
      <polyline points="205,98 240,86 270,92 305,64 340,72 390,34" fill="none" stroke={COLORS.sage} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </AssetShell>
);
