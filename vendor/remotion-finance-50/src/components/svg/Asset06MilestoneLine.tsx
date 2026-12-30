import React from 'react';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset06MilestoneLineProps {
  labels?: [string, string, string, string];
  activeIndex?: number;
}

export const Asset06MilestoneLine: React.FC<Asset06MilestoneLineProps> = ({
  labels = ['Rp0', 'Rp10 Jt', 'Rp25 Jt', 'Rp50 Jt'],
  activeIndex = 2,
}) => {
  const xs = [60, 260, 460, 660];
  return (
    <AssetShell enterDirection="up">
      <svg viewBox="0 0 720 150" width="720" xmlns="http://www.w3.org/2000/svg">
        <line x1="60" y1="70" x2="660" y2="70" stroke={COLORS.cream} strokeWidth="10" strokeLinecap="round" opacity="0.3" />
        <line x1="60" y1="70" x2={xs[activeIndex]} y2="70" stroke={COLORS.gold} strokeWidth="10" strokeLinecap="round" />
        {xs.map((x, i) => (
          <g key={i}>
            <circle cx={x} cy="70" r={i === activeIndex ? 22 : 18} fill={i < activeIndex ? COLORS.sage : i === activeIndex ? COLORS.gold : COLORS.navy} stroke={COLORS.cream} strokeWidth={i >= activeIndex ? 4 : 0} />
            <text x={x} y="118" textAnchor="middle" fontFamily={FONT_FAMILY} fontSize="20" fontWeight={i === activeIndex ? '700' : '500'} fill={i === activeIndex ? COLORS.gold : COLORS.cream}>{labels[i]}</text>
          </g>
        ))}
      </svg>
    </AssetShell>
  );
};
