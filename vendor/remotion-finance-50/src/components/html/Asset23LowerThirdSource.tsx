import React from 'react';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset23LowerThirdSourceProps {
  source?: string;
  period?: string;
}

export const Asset23LowerThirdSource: React.FC<Asset23LowerThirdSourceProps> = ({
  source = 'Sumber Data: BPS / BI',
  period = 'Periode Desember 2026',
}) => (
  <AssetShell enterDirection="up">
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        background: COLORS.navy,
        borderLeft: `8px solid ${COLORS.gold}`,
        padding: '16px 28px',
        borderRadius: '0 14px 14px 0',
        fontFamily: FONT_FAMILY,
      }}
    >
      <div>
        <div style={{fontSize: 22, fontWeight: 800, color: COLORS.cream}}>{source}</div>
        <div style={{fontSize: 16, color: COLORS.gold}}>{period}</div>
      </div>
    </div>
  </AssetShell>
);
