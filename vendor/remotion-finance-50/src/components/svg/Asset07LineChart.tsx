import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset07LineChartProps {
  title?: string;
}

export const Asset07LineChart: React.FC<Asset07LineChartProps> = ({title = 'Tren Harga 6 Bulan'}) => {
  const frame = useCurrentFrame();
  const len = 760;
  const offset = interpolate(frame, [0, 35], [len, 0], {extrapolateRight: 'clamp'});
  return (
    <AssetShell enterDirection="up">
      <svg viewBox="0 0 700 320" width="700" xmlns="http://www.w3.org/2000/svg">
        <rect width="700" height="320" rx="20" fill={COLORS.navy} />
        <g stroke={COLORS.cream} strokeOpacity="0.15" strokeWidth="2">
          <line x1="60" y1="80" x2="650" y2="80" /><line x1="60" y1="160" x2="650" y2="160" /><line x1="60" y1="240" x2="650" y2="240" />
        </g>
        <path d="M60 230 L178 205 L296 220 L414 145 L532 160 L650 75" fill="none" stroke={COLORS.gold} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={len} strokeDashoffset={offset} />
        <circle cx="650" cy="75" r="12" fill={COLORS.cream} stroke={COLORS.gold} strokeWidth="6" />
        <text x="60" y="46" fontFamily={FONT_FAMILY} fontSize="26" fontWeight="700" fill={COLORS.cream}>{title}</text>
      </svg>
    </AssetShell>
  );
};
