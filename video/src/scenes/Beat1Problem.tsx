import React from 'react';
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../theme';
import { VERIFIED_EVIDENCE } from '../timeline';

export interface BeatProps {
  portrait?: boolean;
  showCaptions?: boolean;
}

export const Beat1Problem: React.FC<BeatProps> = ({ portrait = false, showCaptions = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerEnter = spring({ frame, fps, config: { damping: 18, stiffness: 120 } });
  const claimEnter = spring({ frame: Math.max(0, frame - 12), fps, config: { damping: 18, stiffness: 120 } });
  const verdictEnter = spring({ frame: Math.max(0, frame - 46), fps, config: { damping: 16, stiffness: 130 } });

  const verdictPulse = interpolate(frame, [46, 68, 90], [0.85, 1.0, 0.96], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 20% 15%, rgba(37, 99, 235, 0.20), transparent 50%), radial-gradient(circle at 80% 80%, rgba(239, 68, 68, 0.16), transparent 55%), ${THEME.colors.surfaceNavy}`,
        padding: portrait ? '76px 56px 180px' : '58px 88px 120px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      {/* Top bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          opacity: headerEnter,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Img
            src={staticFile('brand/logo-premium.png')}
            style={{
              width: 44,
              height: 44,
              borderRadius: 10,
              objectFit: 'cover',
              boxShadow: '0 0 20px rgba(16, 185, 129, 0.25)',
            }}
          />
          <span
            style={{
              fontFamily: THEME.fonts.display,
              fontSize: 22,
              fontWeight: 700,
              color: THEME.colors.textLight,
              letterSpacing: '-0.02em',
            }}
          >
            AgentV
          </span>
        </div>
        <div
          style={{
            padding: '6px 14px',
            borderRadius: 999,
            backgroundColor: 'rgba(148, 163, 184, 0.12)',
            border: `1px solid ${THEME.colors.borderNavy}`,
            fontFamily: THEME.fonts.mono,
            fontSize: 13,
            color: THEME.colors.textSecondary,
            letterSpacing: '0.06em',
          }}
        >
          01 · THE SILENT FAILURE GAP
        </div>
      </div>

      {/* Headline */}
      <div
        style={{
          transform: `translateY(${interpolate(headerEnter, [0, 1], [20, 0])}px)`,
          opacity: headerEnter,
          maxWidth: portrait ? 940 : 1200,
        }}
      >
        <h1
          style={{
            margin: 0,
            fontFamily: THEME.fonts.display,
            fontSize: portrait ? 58 : 66,
            fontWeight: 800,
            lineHeight: 1.08,
            letterSpacing: '-0.03em',
            color: THEME.colors.textLight,
          }}
        >
          An agent can report{' '}
          <span style={{ color: THEME.colors.emeraldBright }}>success</span>.
          <br />
          And still <span style={{ color: THEME.colors.danger }}>fail the business</span>.
        </h1>
      </div>

      {/* Real revalidation claim vs independent state divergence */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: portrait ? '1fr' : '1fr 1fr',
          gap: portrait ? 24 : 32,
          marginBottom: showCaptions ? 24 : 0,
        }}
      >
        {/* Left: Agent Claim */}
        <div
          style={{
            backgroundColor: THEME.colors.surfaceNavyRaised,
            border: `1px solid ${THEME.colors.borderNavyStrong}`,
            borderRadius: 18,
            padding: portrait ? '26px 28px' : '30px 34px',
            transform: `translateY(${interpolate(claimEnter, [0, 1], [24, 0])}px)`,
            opacity: claimEnter,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <span
              style={{
                fontFamily: THEME.fonts.mono,
                fontSize: 13,
                fontWeight: 600,
                color: THEME.colors.textMuted,
                letterSpacing: '0.06em',
              }}
            >
              AGENT FINAL RESPONSE
            </span>
            <span
              style={{
                padding: '4px 12px',
                borderRadius: 999,
                backgroundColor: 'rgba(16, 185, 129, 0.16)',
                border: '1px solid rgba(16, 185, 129, 0.5)',
                fontFamily: THEME.fonts.mono,
                fontSize: 13,
                fontWeight: 700,
                color: '#34d399',
              }}
            >
              REPORTED: SUCCESS
            </span>
          </div>
          <p
            style={{
              margin: 0,
              fontFamily: THEME.fonts.mono,
              fontSize: portrait ? 21 : 20,
              lineHeight: 1.5,
              color: THEME.colors.textLight,
            }}
          >
            {VERIFIED_EVIDENCE.agentClaim}
          </p>
          <div
            style={{
              marginTop: 18,
              fontFamily: THEME.fonts.mono,
              fontSize: 13,
              color: THEME.colors.textMuted,
            }}
          >
            Run: {VERIFIED_EVIDENCE.wireRunId}
          </div>
        </div>

        {/* Right: Independent Business State */}
        <div
          style={{
            backgroundColor: 'rgba(239, 68, 68, 0.09)',
            border: '1px solid rgba(239, 68, 68, 0.55)',
            borderRadius: 18,
            padding: portrait ? '26px 28px' : '30px 34px',
            transform: `translateY(${interpolate(verdictEnter, [0, 1], [24, 0])}px) scale(${verdictPulse})`,
            opacity: verdictEnter,
            boxShadow: '0 20px 50px rgba(239, 68, 68, 0.15)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <span
              style={{
                fontFamily: THEME.fonts.mono,
                fontSize: 13,
                fontWeight: 600,
                color: '#fca5a5',
                letterSpacing: '0.06em',
              }}
            >
              INDEPENDENT STATE CHECK
            </span>
            <span
              style={{
                padding: '4px 12px',
                borderRadius: 999,
                backgroundColor: 'rgba(239, 68, 68, 0.22)',
                border: '1px solid rgba(239, 68, 68, 0.7)',
                fontFamily: THEME.fonts.mono,
                fontSize: 13,
                fontWeight: 700,
                color: '#fecaca',
              }}
            >
              ATTESTED FAIL
            </span>
          </div>
          <p
            style={{
              margin: 0,
              fontFamily: THEME.fonts.sans,
              fontSize: portrait ? 24 : 23,
              fontWeight: 700,
              lineHeight: 1.38,
              color: '#fee2e2',
            }}
          >
            {VERIFIED_EVIDENCE.independentVerdict}
          </p>
          <div
            style={{
              marginTop: 18,
              fontFamily: THEME.fonts.mono,
              fontSize: 14,
              color: '#fca5a5',
            }}
          >
            {VERIFIED_EVIDENCE.silentCatches}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
