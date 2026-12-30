import React from 'react';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset37RateTransmissionFlowProps {
  steps?: [string, string, string];
}

export const Asset37RateTransmissionFlow: React.FC<Asset37RateTransmissionFlowProps> = ({
  steps = ['BI-Rate', 'Bunga Kredit', 'Belanja Publik'],
}) => (
  <AssetShell enterDirection="up">
    <svg viewBox="0 0 760 140" width="760" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="30" width="180" height="80" rx="16" fill={COLORS.royalBlue} />
      <text x="100" y="78" textAnchor="middle" fontFamily={FONT_FAMILY} fontSize="22" fontWeight="700" fill={COLORS.cream}>{steps[0]}</text>
      <path d="M200 70 L265 70" stroke={COLORS.gold} strokeWidth="8" />
      <rect x="280" y="30" width="190" height="80" rx="16" fill={COLORS.gold} />
      <text x="375" y="78" textAnchor="middle" fontFamily={FONT_FAMILY} fontSize="22" fontWeight="700" fill={COLORS.navy}>{steps[1]}</text>
      <path d="M480 70 L545 70" stroke={COLORS.gold} strokeWidth="8" />
      <rect x="560" y="30" width="190" height="80" rx="16" fill={COLORS.sage} />
      <text x="655" y="78" textAnchor="middle" fontFamily={FONT_FAMILY} fontSize="22" fontWeight="700" fill={COLORS.cream}>{steps[2]}</text>
    </svg>
  </AssetShell>
);
