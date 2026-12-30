import React from 'react';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset41CalendarBadgeProps {
  topText?: string;
  day?: string;
  label?: string;
}

export const Asset41CalendarBadge: React.FC<Asset41CalendarBadgeProps> = ({
  topText = 'TANGGAL',
  day = '25',
  label = 'Gajian Masuk',
}) => (
  <AssetShell enterDirection="scale">
    <svg viewBox="0 0 220 230" width="220" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="20" width="200" height="200" rx="22" fill={COLORS.cream} stroke={COLORS.navy} strokeWidth="6" />
      <path d="M10 42 Q10 20 32 20 L188 20 Q210 20 210 42 L210 78 L10 78 Z" fill={COLORS.royalBlue} />
      <text x="110" y="58" textAnchor="middle" fontFamily={FONT_FAMILY} fontSize="22" fontWeight="800" fill={COLORS.cream}>{topText}</text>
      <text x="110" y="158" textAnchor="middle" fontFamily={FONT_FAMILY} fontSize="74" fontWeight="900" fill={COLORS.navy}>{day}</text>
      <text x="110" y="196" textAnchor="middle" fontFamily={FONT_FAMILY} fontSize="20" fontWeight="700" fill={COLORS.brown}>{label}</text>
    </svg>
  </AssetShell>
);
