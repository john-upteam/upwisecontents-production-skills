import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset03SplitBarProps {
  topLabel?: string;
  topValue?: string;
  topPct?: number;
  bottomLabel?: string;
  bottomValue?: string;
  bottomPct?: number;
}

export const Asset03SplitBar: React.FC<Asset03SplitBarProps> = ({
  topLabel = 'Nominal Gaji',
  topValue = 'Tetap',
  topPct = 90,
  bottomLabel = 'Daya Beli Riil',
  bottomValue = '-12%',
  bottomPct = 66,
}) => {
  const frame = useCurrentFrame();
  const prog = interpolate(frame, [0, 30], [0, 1], {extrapolateRight: 'clamp'});
  const maxW = 540;
  return (
    <AssetShell enterDirection="up">
      <svg viewBox="0 0 740 210" width="740" xmlns="http://www.w3.org/2000/svg">
        <rect width="740" height="210" rx="22" fill={COLORS.navy} />
        <text x="36" y="48" fontFamily={FONT_FAMILY} fontSize="24" fill={COLORS.cream}>{topLabel}</text>
        <rect x="36" y="62" width={(topPct / 100) * maxW * prog} height="28" rx="14" fill={COLORS.sage} />
        <text x={52 + (topPct / 100) * maxW * prog} y="84" fontFamily={FONT_FAMILY} fontSize="22" fontWeight="700" fill={COLORS.cream}>{topValue}</text>
        <text x="36" y="132" fontFamily={FONT_FAMILY} fontSize="24" fill={COLORS.cream}>{bottomLabel}</text>
        <rect x="36" y="146" width={(bottomPct / 100) * maxW * prog} height="28" rx="14" fill={COLORS.gold} />
        <text x={52 + (bottomPct / 100) * maxW * prog} y="168" fontFamily={FONT_FAMILY} fontSize="22" fontWeight="700" fill={COLORS.gold}>{bottomValue}</text>
      </svg>
    </AssetShell>
  );
};
