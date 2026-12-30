import React from 'react';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset21MythVsFactProps {
  mythLabel?: string;
  mythText?: string;
  factLabel?: string;
  factText?: string;
}

export const Asset21MythVsFact: React.FC<Asset21MythVsFactProps> = ({
  mythLabel = '✕ MITOS',
  mythText = 'Menabung di kas saja pasti aman nilainya.',
  factLabel = '✓ FAKTA',
  factText = 'Daya beli ikut tergerus laju inflasi.',
}) => (
  <AssetShell enterDirection="up">
    <div style={{display: 'flex', width: 840, borderRadius: 24, overflow: 'hidden', fontFamily: FONT_FAMILY}}>
      <div style={{flex: 1, padding: 32, background: COLORS.brown, color: COLORS.cream}}>
        <div style={{fontSize: 22, fontWeight: 800, color: COLORS.gold}}>{mythLabel}</div>
        <p style={{fontSize: 26, margin: '14px 0 0', lineHeight: 1.35}}>{mythText}</p>
      </div>
      <div style={{flex: 1, padding: 32, background: COLORS.navy, color: COLORS.cream}}>
        <div style={{fontSize: 22, fontWeight: 800, color: COLORS.sage}}>{factLabel}</div>
        <p style={{fontSize: 26, margin: '14px 0 0', lineHeight: 1.35}}>{factText}</p>
      </div>
    </div>
  </AssetShell>
);
