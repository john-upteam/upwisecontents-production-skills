import React from 'react';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface MetricItem {
  label: string;
  value: string;
  bg?: string;
  labelColor?: string;
}

export interface Asset29ScorecardProps {
  metrics?: MetricItem[];
}

export const Asset29Scorecard: React.FC<Asset29ScorecardProps> = ({
  metrics = [
    {label: 'LIKUIDITAS', value: 'Tinggi', bg: COLORS.navy, labelColor: COLORS.gold},
    {label: 'RISIKO', value: 'Rendah', bg: COLORS.royalBlue, labelColor: COLORS.gold},
    {label: 'SKOR', value: '8,5/10', bg: COLORS.sage, labelColor: COLORS.cream},
  ],
}) => (
  <AssetShell enterDirection="up">
    <div style={{display: 'flex', gap: 16, width: 800, fontFamily: FONT_FAMILY, textAlign: 'center'}}>
      {metrics.map((m, idx) => (
        <div key={idx} style={{flex: 1, padding: 24, background: m.bg ?? COLORS.navy, borderRadius: 18, color: COLORS.cream}}>
          <div style={{fontSize: 18, color: m.labelColor ?? COLORS.gold, fontWeight: 700}}>{m.label}</div>
          <div style={{fontSize: 38, fontWeight: 800, marginTop: 6}}>{m.value}</div>
        </div>
      ))}
    </div>
  </AssetShell>
);
