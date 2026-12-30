import React from 'react';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset34RadarRiskProfileProps {
  topLabel?: string;
}

export const Asset34RadarRiskProfile: React.FC<Asset34RadarRiskProfileProps> = ({topLabel = 'Likuiditas'}) => (
  <AssetShell enterDirection="scale">
    <svg viewBox="0 0 320 320" width="320" xmlns="http://www.w3.org/2000/svg">
      <polygon points="160,30 280,120 235,260 85,260 40,120" fill="none" stroke={COLORS.cream} strokeWidth="3" opacity="0.3" />
      <polygon points="160,75 240,135 210,225 110,225 80,135" fill="none" stroke={COLORS.cream} strokeWidth="2" opacity="0.25" />
      <polygon points="160,55 255,140 195,245 120,210 70,130" fill={COLORS.gold} fillOpacity="0.45" stroke={COLORS.gold} strokeWidth="5" />
      <text x="160" y="20" textAnchor="middle" fontFamily={FONT_FAMILY} fontSize="16" fontWeight="700" fill={COLORS.cream}>{topLabel}</text>
    </svg>
  </AssetShell>
);
