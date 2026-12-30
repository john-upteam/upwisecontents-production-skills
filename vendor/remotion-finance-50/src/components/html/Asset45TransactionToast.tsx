import React from 'react';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset45TransactionToastProps {
  title?: string;
  amount?: string;
  positive?: boolean;
}

export const Asset45TransactionToast: React.FC<Asset45TransactionToastProps> = ({
  title = 'Dana Masuk',
  amount = '+Rp1.500.000',
  positive = true,
}) => {
  const accent = positive ? COLORS.sage : COLORS.brown;
  return (
    <AssetShell enterDirection="down">
      <div style={{display: 'flex', alignItems: 'center', gap: 20, width: 580, padding: '22px 26px', background: COLORS.cream, borderRadius: 20, borderLeft: `10px solid ${accent}`, fontFamily: FONT_FAMILY, boxShadow: '0 12px 30px rgba(0,0,0,0.2)'}}>
        <div style={{width: 52, height: 52, borderRadius: '50%', background: accent, color: COLORS.cream, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, fontWeight: 900}}>
          {positive ? '↓' : '↑'}
        </div>
        <div>
          <div style={{fontSize: 20, fontWeight: 800, color: COLORS.navy}}>{title}</div>
          <div style={{fontSize: 26, fontWeight: 900, color: COLORS.royalBlue}}>{amount}</div>
        </div>
      </div>
    </AssetShell>
  );
};
