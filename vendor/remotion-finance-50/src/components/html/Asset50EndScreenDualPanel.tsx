import React from 'react';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset50EndScreenDualPanelProps {
  nextVideoLabel?: string;
  ctaBadge?: string;
  tagline?: string;
}

export const Asset50EndScreenDualPanel: React.FC<Asset50EndScreenDualPanelProps> = ({
  nextVideoLabel = 'Video Selanjutnya',
  ctaBadge = 'FOLLOW',
  tagline = 'Bahas uang tanpa ribet',
}) => (
  <AssetShell enterDirection="scale">
    <div style={{width: 860, padding: 34, background: COLORS.navy, borderRadius: 26, fontFamily: FONT_FAMILY, display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 24, alignItems: 'center'}}>
      <div style={{height: 190, background: COLORS.royalBlue, border: `4px dashed ${COLORS.gold}`, borderRadius: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', color: COLORS.cream, fontSize: 26, fontWeight: 700}}>
        {nextVideoLabel}
      </div>
      <div style={{textAlign: 'center'}}>
        <div style={{width: 120, height: 120, borderRadius: '50%', background: COLORS.gold, color: COLORS.navy, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, fontWeight: 900}}>
          {ctaBadge}
        </div>
        <div style={{color: COLORS.cream, fontSize: 20, marginTop: 12}}>{tagline}</div>
      </div>
    </div>
  </AssetShell>
);
