import React from 'react';
import {COLORS} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface ReceiptLine {
  label: string;
  amount: string;
}

export interface Asset38ReceiptBreakdownProps {
  title?: string;
  lines?: ReceiptLine[];
  totalLabel?: string;
  totalAmount?: string;
}

export const Asset38ReceiptBreakdown: React.FC<Asset38ReceiptBreakdownProps> = ({
  title = 'POS BULANAN',
  lines = [
    {label: 'Dapur', amount: 'Rp2.500k'},
    {label: 'Listrik & Air', amount: 'Rp700k'},
    {label: 'Komuter', amount: 'Rp800k'},
  ],
  totalLabel = 'TOTAL',
  totalAmount = 'Rp4.000k',
}) => (
  <AssetShell enterDirection="up">
    <div style={{width: 460, padding: 30, background: COLORS.cream, borderTop: `8px dashed ${COLORS.brown}`, borderBottom: `8px dashed ${COLORS.brown}`, fontFamily: 'monospace', color: COLORS.navy, fontSize: 22}}>
      <div style={{textAlign: 'center', fontWeight: 900, fontSize: 26, marginBottom: 18}}>{title}</div>
      {lines.map((line, idx) => (
        <div key={idx} style={{display: 'flex', justifyContent: 'space-between', marginBottom: 10}}>
          <span>{line.label}</span>
          <span>{line.amount}</span>
        </div>
      ))}
      <hr style={{border: 'none', borderTop: `2px dashed ${COLORS.navy}`, margin: '14px 0'}} />
      <div style={{display: 'flex', justifyContent: 'space-between', fontWeight: 900, color: COLORS.royalBlue}}>
        <span>{totalLabel}</span>
        <span>{totalAmount}</span>
      </div>
    </div>
  </AssetShell>
);
