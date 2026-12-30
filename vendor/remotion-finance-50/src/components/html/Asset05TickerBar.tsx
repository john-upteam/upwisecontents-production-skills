import React from 'react';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface TickerItem {
  label: string;
  value: string;
  color?: string;
}

export interface Asset05TickerBarProps {
  items?: TickerItem[];
}

export const Asset05TickerBar: React.FC<Asset05TickerBarProps> = ({
  items = [
    {label: 'USD/IDR', value: 'Rp18.400', color: COLORS.gold},
    {label: 'BI-Rate', value: '6,25%', color: COLORS.gold},
    {label: 'Emas', value: '▲ 1,2%', color: COLORS.sage},
  ],
}) => (
  <AssetShell enterDirection="down">
    <div
      style={{
        width: 960,
        height: 76,
        background: COLORS.royalBlue,
        borderTop: `4px solid ${COLORS.gold}`,
        borderBottom: `4px solid ${COLORS.gold}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-around',
        padding: '0 32px',
        fontFamily: FONT_FAMILY,
        color: COLORS.cream,
        fontSize: 26,
        fontWeight: 700,
      }}
    >
      {items.map((item, idx) => (
        <span key={idx}>
          {item.label} <b style={{color: item.color ?? COLORS.gold}}>{item.value}</b>
        </span>
      ))}
    </div>
  </AssetShell>
);
