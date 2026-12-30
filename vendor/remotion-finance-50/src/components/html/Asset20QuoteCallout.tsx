import React from 'react';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset20QuoteCalloutProps {
  text?: string;
  accentColor?: string;
}

export const Asset20QuoteCallout: React.FC<Asset20QuoteCalloutProps> = ({
  text = 'Inflasi: Harga Naik, Nilai Menyusut',
  accentColor = COLORS.royalBlue,
}) => (
  <AssetShell enterDirection="scale">
    <div
      style={{
        width: 780,
        padding: '34px 40px',
        background: COLORS.cream,
        borderLeft: `12px solid ${accentColor}`,
        borderRadius: 16,
        fontFamily: FONT_FAMILY,
        color: COLORS.navy,
        fontSize: 34,
        fontWeight: 700,
        lineHeight: 1.35,
        boxShadow: '0 14px 36px rgba(0,0,0,0.24)',
      }}
    >
      “{text}”
    </div>
  </AssetShell>
);
