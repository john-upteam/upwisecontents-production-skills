import React from 'react';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset19HookCardProps {
  badge?: string;
  title?: string;
}

export const Asset19HookCard: React.FC<Asset19HookCardProps> = ({
  badge = 'EKONOMI HARIAN',
  title = 'Rp100.000 Cepat Habis?',
}) => (
  <AssetShell enterDirection="up">
    <div
      style={{
        width: 820,
        padding: 40,
        background: COLORS.navy,
        borderRadius: 28,
        border: `4px solid ${COLORS.gold}`,
        fontFamily: FONT_FAMILY,
        boxShadow: '0 16px 40px rgba(0,0,0,0.32)',
      }}
    >
      <span
        style={{
          background: COLORS.gold,
          color: COLORS.navy,
          padding: '8px 18px',
          borderRadius: 99,
          fontSize: 20,
          fontWeight: 800,
          letterSpacing: 1,
        }}
      >
        {badge}
      </span>
      <h1 style={{margin: '22px 0 0', fontSize: 52, lineHeight: 1.15, color: COLORS.cream, fontWeight: 800}}>
        {title}
      </h1>
    </div>
  </AssetShell>
);
