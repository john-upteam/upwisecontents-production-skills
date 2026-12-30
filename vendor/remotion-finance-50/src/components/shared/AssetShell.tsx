import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

export interface AssetShellProps {
  children: React.ReactNode;
  enterDirection?: 'up' | 'down' | 'scale' | 'none';
  fadeOutFrames?: number;
  style?: React.CSSProperties;
}

export const AssetShell: React.FC<AssetShellProps> = ({
  children,
  enterDirection = 'up',
  fadeOutFrames = 8,
  style,
}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: {damping: 16, stiffness: 120, mass: 0.8},
  });

  const exitOpacity =
    fadeOutFrames > 0 && durationInFrames > fadeOutFrames
      ? interpolate(
          frame,
          [durationInFrames - fadeOutFrames, durationInFrames - 1],
          [1, 0],
          {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
        )
      : 1;

  let transform = 'none';
  if (enterDirection === 'up') {
    transform = `translateY(${interpolate(enter, [0, 1], [48, 0])}px)`;
  } else if (enterDirection === 'down') {
    transform = `translateY(${interpolate(enter, [0, 1], [-48, 0])}px)`;
  } else if (enterDirection === 'scale') {
    transform = `scale(${interpolate(enter, [0, 1], [0.88, 1])})`;
  }

  return (
    <div
      style={{
        opacity: Math.min(enter, exitOpacity),
        transform,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        ...style,
      }}
    >
      {children}
    </div>
  );
};
