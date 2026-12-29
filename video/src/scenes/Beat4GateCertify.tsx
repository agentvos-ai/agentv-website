import React from 'react';
import { AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ProductFrame } from '../components/ProductFrame';
import { THEME } from '../theme';
import { VERIFIED_EVIDENCE } from '../timeline';
import { BeatProps } from './Beat1Problem';

export const Beat4GateCertify: React.FC<BeatProps> = ({ portrait = false, showCaptions = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const headerEnter = spring({ frame, fps, config: { damping: 18, stiffness: 120 } });

  const isCertifyPhase = frame >= 90;

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 80% 15%, rgba(5, 150, 105, 0.18), transparent 48%), ${THEME.colors.surfaceNavy}`,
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
              color: THEME.colors.emeraldBright,
              letterSpacing: '0.07em',
              marginBottom: 4,
            }}
          >
            {isCertifyPhase ? '04B · AUDIT-GRADE CRYPTOGRAPHIC EVIDENCE' : '04A · POLICY & HITL RELEASE GATE'}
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
            {isCertifyPhase ? 'Gate releases with verifiable evidence.' : 'Enforce policies and human approvals.'}
          </h2>
        </div>

        <div
          style={{
            padding: '10px 18px',
            borderRadius: 12,
            backgroundColor: 'rgba(5, 150, 105, 0.14)',
            border: '1px solid rgba(16, 185, 129, 0.45)',
            fontFamily: THEME.fonts.mono,
            fontSize: portrait ? 13 : 14,
            fontWeight: 600,
            color: '#6ee7b7',
          }}
        >
          {isCertifyPhase ? VERIFIED_EVIDENCE.cryptoSeal : VERIFIED_EVIDENCE.gateApproved}
        </div>
      </div>

      <div style={{ flex: 1, minHeight: 0, position: 'relative', marginBottom: showCaptions ? 10 : 0 }}>
        <Sequence from={0} durationInFrames={90} layout="none">
          <ProductFrame
            videoSrc="footage/seq04_release_gate_hitl.mp4"
            urlBar="control-plane.agentvos.ai/v2/runs/physician-cli-revalidation"
            badgeText="HITL + GATE ENFORCED"
            badgeTone="emerald"
            zoomFrom={1.0}
            zoomTo={1.12}
            panY={[0, -24]}
            compact={portrait}
          />
        </Sequence>
        <Sequence from={90} durationInFrames={108} layout="none">
          <ProductFrame
            videoSrc="footage/seq05_signed_evidence.mp4"
            urlBar="control-plane.agentvos.ai/v2/trust"
            badgeText="ED25519 + ML-DSA-65"
            badgeTone="blue"
            zoomFrom={1.04}
            zoomTo={1.16}
            panY={[0, -24]}
            compact={portrait}
          />
        </Sequence>
      </div>
    </AbsoluteFill>
  );
};
