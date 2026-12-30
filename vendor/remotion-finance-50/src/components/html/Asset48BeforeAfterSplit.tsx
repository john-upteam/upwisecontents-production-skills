import React from 'react';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset48BeforeAfterSplitProps {
  beforeLabel?: string;
  beforeValue?: string;
  afterLabel?: string;
  afterValue?: string;
}

export const Asset48BeforeAfterSplit: React.FC<Asset48BeforeAfterSplitProps> = ({
  beforeLabel = 'SEBELUM',
  beforeValue = 'Sisa Rp200k',
  afterLabel = 'SESUDAH',
  afterValue = 'Sisa Rp1,8 Jt',
}) => (
  <AssetShell enterDirection="up">
    <div style={{display: 'flex', width: 780, gap: 16, fontFamily: FONT_FAMILY}}>
      <div style={{flex: 1, padding: 28, background: COLORS.brown, borderRadius: 20, color: COLORS.cream}}>
        <div style={{fontSize: 18, letterSpacing: 2, opacity: 0.85}}>{beforeLabel}</div>
        <div style={{fontSize: 38, fontWeight: 900, marginTop: 8}}>{beforeValue}</div>
      </div>
      <div style={{flex: 1, padding: 28, background: COLORS.sage, borderRadius: 20, color: COLORS.cream}}>
        <div style={{fontSize: 18, letterSpacing: 2, opacity: 0.85}}>{afterLabel}</div>
        <div style={{fontSize: 38, fontWeight: 900, marginTop: 8}}>{afterValue}</div>
      </div>
    </div>
  </AssetShell>
);
