import React from 'react';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset30ClosingCtaProps {
  headline?: string;
  buttonText?: string;
}

export const Asset30ClosingCta: React.FC<Asset30ClosingCtaProps> = ({
  headline = 'Barang Apa Paling Naik?',
  buttonText = 'Tulis di Komentar',
}) => (
  <AssetShell enterDirection="scale">
    <div
      style={{
        width: 760,
        padding: 40,
        background: COLORS.royalBlue,
        borderRadius: 28,
        textAlign: 'center',
        border: `5px solid ${COLORS.gold}`,
        fontFamily: FONT_FAMILY,
        boxShadow: '0 16px 40px rgba(0,0,0,0.32)',
      }}
    >
      <div style={{fontSize: 40, fontWeight: 800, color: COLORS.cream}}>{headline}</div>
      <div
        style={{
          display: 'inline-block',
          marginTop: 22,
          padding: '14px 36px',
          background: COLORS.gold,
          color: COLORS.navy,
          borderRadius: 99,
          fontSize: 24,
          fontWeight: 800,
        }}
      >
        {buttonText}
      </div>
    </div>
  </AssetShell>
);
