import React from 'react';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset44BreakingNewsBannerProps {
  tag?: string;
  headline?: string;
}

export const Asset44BreakingNewsBanner: React.FC<Asset44BreakingNewsBannerProps> = ({
  tag = 'UPDATE',
  headline = 'Dampak kurs dolar ke harga bahan pangan harian',
}) => (
  <AssetShell enterDirection="up">
    <div style={{display: 'flex', width: 860, borderRadius: 14, overflow: 'hidden', fontFamily: FONT_FAMILY}}>
      <div style={{background: COLORS.gold, color: COLORS.navy, padding: '22px 28px', fontSize: 24, fontWeight: 900}}>
        {tag}
      </div>
      <div style={{flex: 1, background: COLORS.navy, color: COLORS.cream, padding: '22px 28px', fontSize: 26, fontWeight: 700}}>
        {headline}
      </div>
    </div>
  </AssetShell>
);
