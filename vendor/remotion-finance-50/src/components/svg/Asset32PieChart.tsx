import React from 'react';
import {COLORS} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export const Asset32PieChart: React.FC = () => (
  <AssetShell enterDirection="scale">
    <svg viewBox="0 0 320 320" width="320" xmlns="http://www.w3.org/2000/svg">
      <circle cx="160" cy="160" r="70" fill="none" stroke={COLORS.navy} strokeWidth="140" strokeDasharray="176 440" />
      <circle cx="160" cy="160" r="70" fill="none" stroke={COLORS.gold} strokeWidth="140" strokeDasharray="110 440" strokeDashoffset="-176" />
      <circle cx="160" cy="160" r="70" fill="none" stroke={COLORS.sage} strokeWidth="140" strokeDasharray="88 440" strokeDashoffset="-286" />
      <circle cx="160" cy="160" r="70" fill="none" stroke={COLORS.brown} strokeWidth="140" strokeDasharray="66 440" strokeDashoffset="-374" />
    </svg>
  </AssetShell>
);
