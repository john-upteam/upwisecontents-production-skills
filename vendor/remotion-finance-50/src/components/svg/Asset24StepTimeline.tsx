import React from 'react';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset24StepTimelineProps {
  steps?: [string, string, string];
}

export const Asset24StepTimeline: React.FC<Asset24StepTimelineProps> = ({
  steps = ['1. Catat arus kas', '2. Tutup bocor halus', '3. Alokasi otomatis'],
}) => (
  <AssetShell enterDirection="up">
    <svg viewBox="0 0 560 320" width="560" xmlns="http://www.w3.org/2000/svg">
      <line x1="48" y1="48" x2="48" y2="272" stroke={COLORS.gold} strokeWidth="6" />
      <circle cx="48" cy="48" r="18" fill={COLORS.royalBlue} />
      <text x="90" y="56" fontFamily={FONT_FAMILY} fontSize="26" fontWeight="700" fill={COLORS.cream}>{steps[0]}</text>
      <circle cx="48" cy="160" r="18" fill={COLORS.gold} />
      <text x="90" y="168" fontFamily={FONT_FAMILY} fontSize="26" fontWeight="700" fill={COLORS.cream}>{steps[1]}</text>
      <circle cx="48" cy="272" r="18" fill={COLORS.sage} />
      <text x="90" y="280" fontFamily={FONT_FAMILY} fontSize="26" fontWeight="700" fill={COLORS.cream}>{steps[2]}</text>
    </svg>
  </AssetShell>
);
