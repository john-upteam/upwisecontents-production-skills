import React from 'react';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset43ProtectionShieldProps {
  label?: string;
}

export const Asset43ProtectionShield: React.FC<Asset43ProtectionShieldProps> = ({label = 'TERLINDUNGI'}) => (
  <AssetShell enterDirection="scale">
    <svg viewBox="0 0 260 280" width="260" xmlns="http://www.w3.org/2000/svg">
      <path d="M130 18 L230 56 L220 158 C210 212 170 245 130 264 C90 245 50 212 40 158 L30 56 Z" fill={COLORS.royalBlue} stroke={COLORS.gold} strokeWidth="10" />
      <path d="M88 142 L118 172 L176 110" fill="none" stroke={COLORS.sage} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
      <text x="130" y="218" textAnchor="middle" fontFamily={FONT_FAMILY} fontSize="22" fontWeight="800" fill={COLORS.cream}>{label}</text>
    </svg>
  </AssetShell>
);
