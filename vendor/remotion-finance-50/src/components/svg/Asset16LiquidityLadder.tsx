import React from 'react';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset16LiquidityLadderProps {
  steps?: [string, string, string];
}

export const Asset16LiquidityLadder: React.FC<Asset16LiquidityLadderProps> = ({
  steps = ['Kas Harian', 'Deposito', 'Jangka Panjang'],
}) => (
  <AssetShell enterDirection="up">
    <svg viewBox="0 0 660 280" width="660" xmlns="http://www.w3.org/2000/svg">
      <rect x="30" y="180" width="190" height="80" rx="14" fill={COLORS.sage} />
      <text x="125" y="228" textAnchor="middle" fontFamily={FONT_FAMILY} fontSize="22" fontWeight="700" fill={COLORS.cream}>{steps[0]}</text>
      <rect x="235" y="110" width="190" height="150" rx="14" fill={COLORS.gold} />
      <text x="330" y="192" textAnchor="middle" fontFamily={FONT_FAMILY} fontSize="22" fontWeight="700" fill={COLORS.navy}>{steps[1]}</text>
      <rect x="440" y="40" width="190" height="220" rx="14" fill={COLORS.navy} />
      <text x="535" y="156" textAnchor="middle" fontFamily={FONT_FAMILY} fontSize="20" fontWeight="700" fill={COLORS.cream}>{steps[2]}</text>
    </svg>
  </AssetShell>
);
