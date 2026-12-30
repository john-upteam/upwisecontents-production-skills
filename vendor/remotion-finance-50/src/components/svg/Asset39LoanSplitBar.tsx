import React from 'react';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset39LoanSplitBarProps {
  title?: string;
  principalLabel?: string;
  interestLabel?: string;
}

export const Asset39LoanSplitBar: React.FC<Asset39LoanSplitBarProps> = ({
  title = 'Komposisi Cicilan Bulan ke-1',
  principalLabel = 'Pokok 39%',
  interestLabel = 'Bunga 61%',
}) => (
  <AssetShell enterDirection="up">
    <svg viewBox="0 0 680 170" width="680" xmlns="http://www.w3.org/2000/svg">
      <rect width="680" height="170" rx="20" fill={COLORS.navy} />
      <text x="32" y="48" fontFamily={FONT_FAMILY} fontSize="24" fontWeight="700" fill={COLORS.cream}>{title}</text>
      <rect x="32" y="72" width="240" height="44" rx="8" fill={COLORS.sage} />
      <rect x="278" y="72" width="370" height="44" rx="8" fill={COLORS.gold} />
      <text x="152" y="102" textAnchor="middle" fontFamily={FONT_FAMILY} fontSize="20" fontWeight="700" fill={COLORS.cream}>{principalLabel}</text>
      <text x="463" y="102" textAnchor="middle" fontFamily={FONT_FAMILY} fontSize="20" fontWeight="700" fill={COLORS.navy}>{interestLabel}</text>
    </svg>
  </AssetShell>
);
