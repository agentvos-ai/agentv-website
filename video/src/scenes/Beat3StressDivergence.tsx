import React from 'react';
import { AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ProductFrame } from '../components/ProductFrame';
import { THEME } from '../theme';
import { BeatProps } from './Beat1Problem';

export const Beat3StressDivergence: React.FC<BeatProps> = ({ portrait = false, showCaptions = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const headerEnter = spring({ frame, fps, config: { damping: 18, stiffness: 120 } });

  const isDivergencePhase = frame >= 95;

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 25% 18%, rgba(37, 99, 235, 0.16), transparent 48%), radial-gradient(circle at 80% 80%, rgba(239, 68, 68, 0.14), transparent 50%), ${THEME.colors.surfaceNavy}`,
        padding: portrait ? '56px 40px 170px' : '40px 72px 115px',
        display: 'flex',
        flexDirection: 'column',
        gap: portrait ? 22 : 20,
      }}
    >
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
              color: isDivergencePhase ? '#fca5a5' : THEME.colors.blueBright,
              letterSpacing: '0.07em',
              marginBottom: 4,
            }}
          >
            {isDivergencePhase ? '03B · SILENT STATE DIVERGENCE' : '03A · ADVERSARIAL MUTATION'}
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
            {isDivergencePhase ? 'Detect failures other tools miss.' : 'Stress-test entire agentic workflows.'}
          </h2>
        </div>

        <div
          style={{
            padding: '10px 18px',
            borderRadius: 12,
            backgroundColor: isDivergencePhase ? 'rgba(239, 68, 68, 0.16)' : 'rgba(37, 99, 235, 0.16)',
            border: isDivergencePhase
              ? '1px solid rgba(239, 68, 68, 0.55)'
              : '1px solid rgba(59, 130, 246, 0.5)',
            fontFamily: THEME.fonts.mono,
            fontSize: portrait ? 14 : 15,
            fontWeight: 600,
            color: isDivergencePhase ? '#fecaca' : '#93c5fd',
          }}
        >
          {isDivergencePhase
            ? '7 Silent Failures Caught · 22 Examined Runs'
            : 'Wire Transfer SSD · Fault Injection Active'}
        </div>
      </div>

      <div style={{ flex: 1, minHeight: 0, position: 'relative', marginBottom: showCaptions ? 10 : 0 }}>
        <Sequence from={0} durationInFrames={95} layout="none">
          <ProductFrame
            videoSrc="footage/seq02_adversarial_mutation.mp4"
            urlBar="control-plane.agentvos.ai/v2/runs/sanctions-corruption"
            badgeText="ADVERSARIAL MUTATION"
            badgeTone="blue"
            zoomFrom={1.0}
            zoomTo={1.12}
            panY={[0, -28]}
            compact={portrait}
          />
        </Sequence>
        <Sequence from={95} durationInFrames={85} layout="none">
          <ProductFrame
            videoSrc="footage/seq03_silent_divergence.mp4"
            urlBar="control-plane.agentvos.ai/v2/runs · Failed Verification"
            badgeText="SILENT DIVERGENCE DETECTED"
            badgeTone="danger"
            zoomFrom={1.06}
            zoomTo={1.20}
            panY={[-12, -38]}
            compact={portrait}
          />
        </Sequence>
      </div>
    </AbsoluteFill>
  );
};
