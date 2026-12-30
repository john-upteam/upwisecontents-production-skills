import React from 'react';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset28WarningStripProps {
  text?: string;
}

export const Asset28WarningStrip: React.FC<Asset28WarningStripProps> = ({
  text = 'Waspadai beban tetap di atas 30% gaji',
}) => (
  <AssetShell enterDirection="scale">
    <svg viewBox="0 0 700 110" width="700" xmlns="http://www.w3.org/2000/svg">
      <rect width="700" height="110" rx="18" fill={COLORS.brown} />
      <polygon points="62,24 94,82 30,82" fill={COLORS.gold} />
      <text x="62" y="74" textAnchor="middle" fontFamily={FONT_FAMILY} fontSize="36" fontWeight="900" fill={COLORS.navy}>!</text>
      <text x="122" y="65" fontFamily={FONT_FAMILY} fontSize="25" fontWeight="700" fill={COLORS.cream}>{text}</text>
    </svg>
  </AssetShell>
);
