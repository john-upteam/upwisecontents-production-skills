import React from 'react';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset18RunwayBridgeProps {
  label?: string;
}

export const Asset18RunwayBridge: React.FC<Asset18RunwayBridgeProps> = ({label = 'Runway 6 Bulan'}) => (
  <AssetShell enterDirection="up">
    <svg viewBox="0 0 680 180" width="680" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="110" width="110" height="60" rx="8" fill={COLORS.brown} />
      <rect x="560" y="110" width="110" height="60" rx="8" fill={COLORS.sage} />
      <rect x="95" y="96" width="490" height="24" rx="6" fill={COLORS.gold} />
      <path d="M120 96 Q 340 15 560 96" fill="none" stroke={COLORS.royalBlue} strokeWidth="8" />
      <text x="340" y="156" textAnchor="middle" fontFamily={FONT_FAMILY} fontSize="26" fontWeight="800" fill={COLORS.cream}>{label}</text>
    </svg>
  </AssetShell>
);
