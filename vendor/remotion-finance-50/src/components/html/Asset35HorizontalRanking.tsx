import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface RankItem {
  label: string;
  valueLabel: string;
  pct: number;
  color?: string;
}

export interface Asset35HorizontalRankingProps {
  items?: RankItem[];
}

export const Asset35HorizontalRanking: React.FC<Asset35HorizontalRankingProps> = ({
  items = [
    {label: '1. Makan & Dapur', valueLabel: '38%', pct: 76, color: COLORS.gold},
    {label: '2. Transportasi', valueLabel: '24%', pct: 48, color: COLORS.sage},
    {label: '3. Utilitas', valueLabel: '16%', pct: 32, color: COLORS.cream},
  ],
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, 30], [0, 1], {extrapolateRight: 'clamp'});

  return (
    <AssetShell enterDirection="up">
      <div style={{width: 720, padding: 30, background: COLORS.navy, borderRadius: 22, fontFamily: FONT_FAMILY, color: COLORS.cream, display: 'flex', flexDirection: 'column', gap: 18}}>
        {items.map((item, idx) => (
          <div key={idx}>
            <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 22, marginBottom: 6}}>
              <span>{item.label}</span>
              <b>{item.valueLabel}</b>
            </div>
            <div style={{height: 18, background: COLORS.royalBlue, borderRadius: 9, overflow: 'hidden'}}>
              <div style={{width: `${item.pct * progress}%`, height: '100%', background: item.color ?? COLORS.gold}} />
            </div>
          </div>
        ))}
      </div>
    </AssetShell>
  );
};
