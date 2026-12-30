import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset12RiskGaugeProps {
  label?: string;
  angleDeg?: number;
}

export const Asset12RiskGauge: React.FC<Asset12RiskGaugeProps> = ({
  label = 'RISIKO MENENGAH',
  angleDeg = 42,
}) => {
  const frame = useCurrentFrame();
  const rot = interpolate(frame, [0, 35], [-75, angleDeg], {extrapolateRight: 'clamp'});
  return (
    <AssetShell enterDirection="scale">
      <svg viewBox="0 0 400 230" width="400" xmlns="http://www.w3.org/2000/svg">
        <path d="M50 190 A 150 150 0 0 1 350 190" fill="none" stroke={COLORS.cream} strokeWidth="28" strokeLinecap="round" opacity="0.25" />
        <path d="M50 190 A 150 150 0 0 1 200 40" fill="none" stroke={COLORS.sage} strokeWidth="28" strokeLinecap="round" />
        <path d="M200 40 A 150 150 0 0 1 310 90" fill="none" stroke={COLORS.gold} strokeWidth="28" strokeLinecap="round" />
        <g transform={`rotate(${rot} 200 190)`}>
          <line x1="200" y1="190" x2="200" y2="70" stroke={COLORS.cream} strokeWidth="8" strokeLinecap="round" />
        </g>
        <circle cx="200" cy="190" r="14" fill={COLORS.gold} />
        <text x="200" y="220" textAnchor="middle" fontFamily={FONT_FAMILY} fontSize="22" fontWeight="700" fill={COLORS.cream}>{label}</text>
      </svg>
    </AssetShell>
  );
};
