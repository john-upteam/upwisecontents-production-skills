import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset08BarChartProps {
  labels?: string[];
  values?: number[];
}

export const Asset08BarChart: React.FC<Asset08BarChartProps> = ({
  labels = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei'],
  values = [100, 140, 120, 170, 200],
}) => {
  const frame = useCurrentFrame();
  const prog = interpolate(frame, [0, 28], [0, 1], {extrapolateRight: 'clamp'});
  return (
    <AssetShell enterDirection="up">
      <svg viewBox="0 0 640 300" width="640" xmlns="http://www.w3.org/2000/svg">
        <rect width="640" height="300" rx="20" fill={COLORS.cream} />
        {values.map((v, i) => {
          const h = v * prog;
          const x = 60 + i * 110;
          const isLast = i === values.length - 1;
          return (
            <g key={i}>
              <rect x={x} y={250 - h} width="72" height={h} rx="10" fill={isLast ? COLORS.gold : COLORS.royalBlue} />
              <text x={x + 36} y="278" fontFamily={FONT_FAMILY} fontSize="20" fontWeight={isLast ? '700' : '500'} fill={COLORS.navy} textAnchor="middle">{labels[i]}</text>
            </g>
          );
        })}
      </svg>
    </AssetShell>
  );
};
