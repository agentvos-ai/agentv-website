import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { CAPTIONS } from '../timeline';
import { THEME } from '../theme';

export interface CaptionBarProps {
  portrait?: boolean;
}

export const CaptionBar: React.FC<CaptionBarProps> = ({ portrait = false }) => {
  const frame = useCurrentFrame();
  const active = CAPTIONS.find((c) => frame >= c.startFrame && frame < c.endFrame);
  if (!active) return null;

  const fadeIn = interpolate(frame, [active.startFrame, active.startFrame + 6], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(frame, [active.endFrame - 6, active.endFrame], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        left: portrait ? 48 : 120,
        right: portrait ? 48 : 120,
        bottom: portrait ? 52 : 34,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        opacity: Math.min(fadeIn, fadeOut),
      }}
    >
      <div
        style={{
          backgroundColor: 'rgba(6, 13, 27, 0.88)',
          border: `1px solid ${THEME.colors.borderNavyStrong}`,
          backdropFilter: 'blur(12px)',
          borderRadius: 12,
          padding: portrait ? '14px 24px' : '12px 28px',
          boxShadow: '0 12px 32px rgba(0, 0, 0, 0.5)',
          maxWidth: portrait ? 920 : 1240,
          textAlign: 'center',
        }}
      >
        <span
          style={{
            fontFamily: THEME.fonts.sans,
            fontSize: portrait ? 28 : 26,
            fontWeight: 600,
            color: THEME.colors.textLight,
            lineHeight: 1.35,
            letterSpacing: '-0.01em',
          }}
        >
          {active.text}
        </span>
      </div>
    </div>
  );
};
