import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset04DonutProgressProps {
  percent?: number;
  label?: string;
}

export const Asset04DonutProgress: React.FC<Asset04DonutProgressProps> = ({
  percent = 70,
  label = 'Dana Darurat',
}) => {
  const frame = useCurrentFrame();
  const r = 96;
  const circ = 2 * Math.PI * r;
  const prog = interpolate(frame, [0, 35], [0, percent / 100], {extrapolateRight: 'clamp'});
  return (
    <AssetShell enterDirection="scale">
      <svg viewBox="0 0 260 260" width="260" xmlns="http://www.w3.org/2000/svg">
        <circle cx="130" cy="130" r={r} fill="none" stroke={COLORS.cream} strokeWidth="26" opacity="0.25" />
        <circle cx="130" cy="130" r={r} fill="none" stroke={COLORS.gold} strokeWidth="26" strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={circ * (1 - prog)} transform="rotate(-90 130 130)" />
        <text x="130" y="126" textAnchor="middle" fontFamily={FONT_FAMILY} fontSize="48" fontWeight="800" fill={COLORS.cream}>{Math.round(prog * 100)}%</text>
        <text x="130" y="158" textAnchor="middle" fontFamily={FONT_FAMILY} fontSize="20" fill={COLORS.gold}>{label}</text>
      </svg>
    </AssetShell>
  );
};
