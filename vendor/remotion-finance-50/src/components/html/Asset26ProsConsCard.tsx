import React from 'react';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset26ProsConsCardProps {
  proTitle?: string;
  proText?: string;
  conTitle?: string;
  conText?: string;
}

export const Asset26ProsConsCard: React.FC<Asset26ProsConsCardProps> = ({
  proTitle = '▲ UNTUNG',
  proText = 'Ekspor lebih kompetitif',
  conTitle = '▼ RISIKO',
  conText = 'Bahan impor makin mahal',
}) => (
  <AssetShell enterDirection="up">
    <div
      style={{
        width: 720,
        padding: 30,
        background: COLORS.navy,
        borderRadius: 20,
        fontFamily: FONT_FAMILY,
        color: COLORS.cream,
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 24,
      }}
    >
      <div>
        <div style={{color: COLORS.sage, fontWeight: 800, fontSize: 20, marginBottom: 10}}>{proTitle}</div>
        <div style={{fontSize: 24}}>{proText}</div>
      </div>
      <div>
        <div style={{color: COLORS.gold, fontWeight: 800, fontSize: 20, marginBottom: 10}}>{conTitle}</div>
        <div style={{fontSize: 24}}>{conText}</div>
      </div>
    </div>
  </AssetShell>
);
