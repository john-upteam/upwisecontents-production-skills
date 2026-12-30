import React from 'react';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset10CompoundAreaChartProps {
  title?: string;
}

export const Asset10CompoundAreaChart: React.FC<Asset10CompoundAreaChartProps> = ({
  title = 'Bunga Majemuk vs Linear',
}) => (
  <AssetShell enterDirection="up">
    <svg viewBox="0 0 700 300" width="700" xmlns="http://www.w3.org/2000/svg">
      <rect width="700" height="300" rx="20" fill={COLORS.navy} />
      <defs>
        <linearGradient id="goldGrad10" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={COLORS.gold} stopOpacity="0.65" />
          <stop offset="100%" stopColor={COLORS.gold} stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <path d="M50 250 Q 320 240 650 50 L650 250 Z" fill="url(#goldGrad10)" />
      <path d="M50 250 Q 320 240 650 50" fill="none" stroke={COLORS.gold} strokeWidth="7" strokeLinecap="round" />
      <line x1="50" y1="250" x2="650" y2="180" stroke={COLORS.cream} strokeWidth="4" strokeDasharray="10 10" opacity="0.7" />
      <text x="60" y="56" fontFamily={FONT_FAMILY} fontSize="24" fill={COLORS.gold} fontWeight="700">{title}</text>
    </svg>
  </AssetShell>
);
