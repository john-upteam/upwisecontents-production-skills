import React from 'react';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset42FxSwapCardProps {
  baseCode?: string;
  baseValue?: string;
  quoteCode?: string;
  quoteValue?: string;
}

export const Asset42FxSwapCard: React.FC<Asset42FxSwapCardProps> = ({
  baseCode = 'USD',
  baseValue = '$1',
  quoteCode = 'IDR',
  quoteValue = 'Rp18.400',
}) => (
  <AssetShell enterDirection="up">
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: 720,
        padding: '28px 34px',
        background: COLORS.navy,
        borderRadius: 22,
        border: `4px solid ${COLORS.gold}`,
        fontFamily: FONT_FAMILY,
        color: COLORS.cream,
        boxShadow: '0 16px 40px rgba(0,0,0,0.28)',
      }}
    >
      <div>
        <div style={{fontSize: 18, color: COLORS.gold, fontWeight: 700}}>{baseCode}</div>
        <div style={{fontSize: 44, fontWeight: 900}}>{baseValue}</div>
      </div>
      <div style={{width: 62, height: 62, borderRadius: '50%', background: COLORS.gold, color: COLORS.navy, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, fontWeight: 900}}>
        ⇄
      </div>
      <div style={{textAlign: 'right'}}>
        <div style={{fontSize: 18, color: COLORS.gold, fontWeight: 700}}>{quoteCode}</div>
        <div style={{fontSize: 44, fontWeight: 900}}>{quoteValue}</div>
      </div>
    </div>
  </AssetShell>
);
