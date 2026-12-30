import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS, FONT_FAMILY} from '../../theme/tokens';
import {AssetShell} from '../shared/AssetShell';

export interface Asset22ChecklistProps {
  title?: string;
  items?: string[];
}

export const Asset22Checklist: React.FC<Asset22ChecklistProps> = ({
  title,
  items = ['Pisahkan rekening operasional', 'Kunci dana darurat 6 bulan', 'Evaluasi langganan rutin'],
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <AssetShell enterDirection="up">
      <div
        style={{
          width: 720,
          padding: 34,
          background: COLORS.navy,
          borderRadius: 22,
          fontFamily: FONT_FAMILY,
          color: COLORS.cream,
          fontSize: 27,
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
          boxShadow: '0 16px 40px rgba(0,0,0,0.28)',
        }}
      >
        {title ? (
          <div style={{fontSize: 22, fontWeight: 800, color: COLORS.gold, letterSpacing: 1, textTransform: 'uppercase'}}>
            {title}
          </div>
        ) : null}
        {items.map((item, idx) => {
          const pop = spring({frame: Math.max(0, frame - idx * 10), fps, config: {damping: 14}});
          return (
            <div key={idx} style={{display: 'flex', alignItems: 'center', gap: 14, opacity: pop, transform: `translateX(${(1 - pop) * -18}px)`}}>
              <span style={{color: COLORS.sage, fontWeight: 900, fontSize: 30}}>✓</span>
              <span>{item}</span>
            </div>
          );
        })}
      </div>
    </AssetShell>
  );
};
