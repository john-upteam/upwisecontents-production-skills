import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset13BalanceScaleProps {
  leftLabel?: string;
  rightLabel?: string;
  tiltDeg?: number;
}

export const Asset13BalanceScale: React.FC<Asset13BalanceScaleProps> = ({
  leftLabel = 'Gaji',
  rightLabel = 'Harga',
  tiltDeg = -10,
}) => {
  const frame = useCurrentFrame();
  const rot = interpolate(frame, [0, 35], [0, tiltDeg], {extrapolateRight: 'clamp'});
  return (
    <AssetShell enterDirection="scale">
      <svg viewBox="0 0 420 260" width="420" xmlns="http://www.w3.org/2000/svg">
        <rect x="198" y="60" width="24" height="160" rx="8" fill={COLORS.brown} />
        <rect x="130" y="210" width="160" height="24" rx="12" fill={COLORS.navy} />
        <g transform={`rotate(${rot} 210 75)`}>
          <line x1="70" y1="75" x2="350" y2="75" stroke={COLORS.gold} strokeWidth="12" strokeLinecap="round" />
          <circle cx="95" cy="135" r="40" fill={COLORS.sage} />
          <text x="95" y="143" textAnchor="middle" fontFamily={FONT_FAMILY} fontSize="20" fontWeight="700" fill={COLORS.cream}>{leftLabel}</text>
          <circle cx="325" cy="135" r="40" fill={COLORS.royalBlue} />
          <text x="325" y="143" textAnchor="middle" fontFamily={FONT_FAMILY} fontSize="18" fontWeight="700" fill={COLORS.cream}>{rightLabel}</text>
        </g>
      </svg>
    </AssetShell>
  );
};
