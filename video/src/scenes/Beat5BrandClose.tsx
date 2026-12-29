import React from 'react';
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../theme';
import { BeatProps } from './Beat1Problem';

export const Beat5BrandClose: React.FC<BeatProps> = ({ portrait = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const intro = spring({ frame, fps, config: { damping: 18, stiffness: 110 } });
  const logoEnter = spring({ frame: Math.max(0, frame - 24), fps, config: { damping: 16, stiffness: 120 } });
  const ctaEnter = spring({ frame: Math.max(0, frame - 52), fps, config: { damping: 18, stiffness: 110 } });

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 35%, rgba(5, 150, 105, 0.22), transparent 55%), radial-gradient(circle at 50% 80%, rgba(37, 99, 235, 0.16), transparent 60%), ${THEME.colors.surfaceNavy}`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: portrait ? '80px 56px 180px' : '64px 96px',
        textAlign: 'center',
      }}
    >
      <p
        style={{
          margin: 0,
          marginBottom: 42,
          fontFamily: THEME.fonts.display,
          fontSize: portrait ? 34 : 36,
          fontWeight: 600,
          color: THEME.colors.textSecondary,
          maxWidth: portrait ? 820 : 980,
          lineHeight: 1.35,
          opacity: intro,
          transform: `translateY(${interpolate(intro, [0, 1], [16, 0])}px)`,
        }}
      >
        Move beyond evaluating responses.{' '}
        <span style={{ color: THEME.colors.textLight, fontWeight: 700 }}>Verify business outcomes.</span>
      </p>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 24,
          opacity: logoEnter,
          transform: `scale(${interpolate(logoEnter, [0, 1], [0.92, 1])})`,
        }}
      >
        <Img
          src={staticFile('brand/logo-premium.png')}
          style={{
            width: portrait ? 92 : 104,
            height: portrait ? 92 : 104,
            borderRadius: 20,
            objectFit: 'cover',
            boxShadow: '0 0 42px rgba(16, 185, 129, 0.28)',
          }}
        />
        <span
          style={{
            fontFamily: THEME.fonts.display,
            fontSize: portrait ? 84 : 96,
            fontWeight: 800,
            color: THEME.colors.textLight,
            letterSpacing: '-0.04em',
          }}
        >
          AgentV
        </span>
      </div>

      <div
        style={{
          marginTop: 22,
          fontFamily: THEME.fonts.display,
          fontSize: portrait ? 30 : 34,
          fontWeight: 600,
          color: THEME.colors.emeraldBright,
          letterSpacing: '-0.015em',
          opacity: ctaEnter,
          transform: `translateY(${interpolate(ctaEnter, [0, 1], [12, 0])}px)`,
        }}
      >
        Verify before you deploy.
      </div>

      <div
        style={{
          marginTop: 28,
          padding: '12px 28px',
          borderRadius: 999,
          backgroundColor: 'rgba(17, 32, 61, 0.9)',
          border: `1px solid ${THEME.colors.borderNavyStrong}`,
          fontFamily: THEME.fonts.mono,
          fontSize: portrait ? 24 : 26,
          fontWeight: 600,
          color: THEME.colors.textLight,
          letterSpacing: '0.02em',
          opacity: ctaEnter,
        }}
      >
        agentvos.ai · The AI Agent Verification OS
      </div>
    </AbsoluteFill>
  );
};
