import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ProductFrame } from '../components/ProductFrame';
import { THEME } from '../theme';
import { BeatProps } from './Beat1Problem';

export const Beat2VerifyClaims: React.FC<BeatProps> = ({ portrait = false, showCaptions = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerEnter = spring({ frame, fps, config: { damping: 18, stiffness: 120 } });
  const pillEnter = spring({ frame: Math.max(0, frame - 24), fps, config: { damping: 16, stiffness: 130 } });

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 75% 12%, rgba(5, 150, 105, 0.16), transparent 45%), ${THEME.colors.surfaceNavy}`,
        padding: portrait ? '56px 40px 170px' : '40px 72px 115px',
        display: 'flex',
        flexDirection: 'column',
        gap: portrait ? 22 : 20,
      }}
    >
      {/* Top headline strip */}
      <div
        style={{
          display: 'flex',
          flexDirection: portrait ? 'column' : 'row',
          alignItems: portrait ? 'flex-start' : 'center',
          justifyContent: 'space-between',
          gap: 12,
          opacity: headerEnter,
          transform: `translateY(${interpolate(headerEnter, [0, 1], [12, 0])}px)`,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: THEME.fonts.mono,
              fontSize: 13,
              fontWeight: 600,
              color: THEME.colors.emeraldBright,
              letterSpacing: '0.07em',
              marginBottom: 4,
            }}
          >
            02 · INDEPENDENT STATE VERIFICATION
          </div>
          <h2
            style={{
              margin: 0,
              fontFamily: THEME.fonts.display,
              fontSize: portrait ? 38 : 40,
              fontWeight: 700,
              color: THEME.colors.textLight,
              letterSpacing: '-0.025em',
            }}
          >
            Verify what agents actually do.
          </h2>
        </div>

        <div
          style={{
            padding: '10px 18px',
            borderRadius: 12,
            backgroundColor: 'rgba(5, 150, 105, 0.14)',
            border: '1px solid rgba(16, 185, 129, 0.45)',
            fontFamily: THEME.fonts.mono,
            fontSize: portrait ? 14 : 15,
            fontWeight: 600,
            color: '#6ee7b7',
            opacity: pillEnter,
          }}
        >
          65 Revalidation Runs · Claims vs. Authoritative State
        </div>
      </div>

      {/* Live Visual Console multi-run verification footage */}
      <div style={{ flex: 1, minHeight: 0, marginBottom: showCaptions ? 10 : 0 }}>
        <ProductFrame
          videoSrc="footage/seq01_dashboard.mp4"
          urlBar="control-plane.agentvos.ai/v2/runs"
          badgeText="MULTI-RUN VERIFICATION"
          badgeTone="emerald"
          zoomFrom={1.0}
          zoomTo={1.12}
          panY={[0, -24]}
          compact={portrait}
        />
      </div>
    </AbsoluteFill>
  );
};
