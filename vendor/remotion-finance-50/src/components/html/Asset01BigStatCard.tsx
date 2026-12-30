import React from 'react';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset01BigStatCardProps {
  label?: string;
  value?: string;
  delta?: string;
  accentColor?: string;
}

export const Asset01BigStatCard: React.FC<Asset01BigStatCardProps> = ({
  label = 'Inflasi Tahunan',
  value = '3,2%',
  delta = '▲ +0,4% dibanding bulan lalu',
  accentColor = COLORS.gold,
}) => (
  <AssetShell enterDirection="up">
    <div
      style={{
        width: 680,
        padding: '36px 40px',
        background: COLORS.navy,
        borderRadius: 24,
        borderLeft: `10px solid ${accentColor}`,
        fontFamily: FONT_FAMILY,
        boxShadow: '0 16px 40px rgba(0,0,0,0.28)',
      }}
    >
      <div style={{fontSize: 24, color: COLORS.cream, opacity: 0.85, letterSpacing: 1.5, textTransform: 'uppercase'}}>
        {label}
      </div>
      <div style={{fontSize: 96, fontWeight: 800, color: accentColor, lineHeight: 1.1}}>{value}</div>
      <div style={{fontSize: 22, color: COLORS.cream, marginTop: 8}}>{delta}</div>
    </div>
  </AssetShell>
);
