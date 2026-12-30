import React from 'react';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset25SideBySideCardProps {
  labelA?: string;
  valueA?: string;
  noteA?: string;
  labelB?: string;
  valueB?: string;
  noteB?: string;
}

export const Asset25SideBySideCard: React.FC<Asset25SideBySideCardProps> = ({
  labelA = 'OPSI A',
  valueA = 'Rp15 Jt',
  noteA = 'Biaya tetap tahunan',
  labelB = 'OPSI B',
  valueB = 'Rp11,5 Jt',
  noteB = 'Lebih hemat Rp3,5 Jt',
}) => (
  <AssetShell enterDirection="up">
    <div style={{display: 'flex', gap: 20, width: 820, fontFamily: FONT_FAMILY}}>
      <div style={{flex: 1, padding: 30, background: COLORS.cream, borderRadius: 20, color: COLORS.navy}}>
        <div style={{fontSize: 22, fontWeight: 800, color: COLORS.brown}}>{labelA}</div>
        <div style={{fontSize: 44, fontWeight: 900, margin: '10px 0'}}>{valueA}</div>
        <div style={{fontSize: 20}}>{noteA}</div>
      </div>
      <div style={{flex: 1, padding: 30, background: COLORS.royalBlue, borderRadius: 20, color: COLORS.cream}}>
        <div style={{fontSize: 22, fontWeight: 800, color: COLORS.gold}}>{labelB}</div>
        <div style={{fontSize: 44, fontWeight: 900, margin: '10px 0'}}>{valueB}</div>
        <div style={{fontSize: 20}}>{noteB}</div>
      </div>
    </div>
  </AssetShell>
);
