import React from 'react';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset27NetReturnCardProps {
  grossLabel?: string;
  grossValue?: string;
  taxLabel?: string;
  taxValue?: string;
  netLabel?: string;
  netValue?: string;
}

export const Asset27NetReturnCard: React.FC<Asset27NetReturnCardProps> = ({
  grossLabel = 'Bunga Kotor',
  grossValue = '5,00%',
  taxLabel = 'Pajak (20%)',
  taxValue = '-1,00%',
  netLabel = 'Bersih',
  netValue = '4,00%',
}) => (
  <AssetShell enterDirection="up">
    <div style={{width: 680, padding: 32, background: COLORS.cream, borderRadius: 20, fontFamily: FONT_FAMILY, color: COLORS.navy}}>
      <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 24, marginBottom: 14}}>
        <span>{grossLabel}</span>
        <b>{grossValue}</b>
      </div>
      <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 24, color: COLORS.brown, marginBottom: 14}}>
        <span>{taxLabel}</span>
        <b>{taxValue}</b>
      </div>
      <hr style={{border: 'none', borderTop: `3px solid ${COLORS.navy}`, margin: '14px 0'}} />
      <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 32, color: COLORS.royalBlue}}>
        <span>{netLabel}</span>
        <b>{netValue}</b>
      </div>
    </div>
  </AssetShell>
);
