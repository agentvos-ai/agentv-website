import React from 'react';
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { THEME } from '../theme';

export interface ProductFrameProps {
  videoSrc: string;
  fallbackImgSrc?: string;
  urlBar: string;
  badgeText?: string;
  badgeTone?: 'emerald' | 'danger' | 'blue' | 'amber';
  zoomFrom?: number;
  zoomTo?: number;
  panX?: [number, number];
  panY?: [number, number];
  startAtSeconds?: number;
  compact?: boolean;
}

const BADGE_TONES = {
  emerald: {
    bg: 'rgba(5, 150, 105, 0.16)',
    border: 'rgba(16, 185, 129, 0.55)',
    text: '#34d399',
  },
  danger: {
    bg: 'rgba(239, 68, 68, 0.16)',
    border: 'rgba(239, 68, 68, 0.6)',
    text: '#fca5a5',
  },
  blue: {
    bg: 'rgba(37, 99, 235, 0.16)',
    border: 'rgba(59, 130, 246, 0.55)',
    text: '#93c5fd',
  },
  amber: {
    bg: 'rgba(245, 158, 11, 0.16)',
    border: 'rgba(245, 158, 11, 0.55)',
    text: '#fcd34d',
  },
};

export const ProductFrame: React.FC<ProductFrameProps> = ({
  videoSrc,
  urlBar,
  badgeText,
  badgeTone = 'emerald',
  zoomFrom = 1.0,
  zoomTo = 1.12,
  panX = [0, 0],
  panY = [0, 0],
  startAtSeconds = 0,
  compact = false,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 120, mass: 0.8 },
  });

  const rawScale = interpolate(frame, [0, durationInFrames], [zoomFrom, zoomTo], {
    extrapolateRight: 'clamp',
  });
  const scale = compact ? Math.min(rawScale, 1.03) : rawScale;
  const translateX = interpolate(frame, [0, durationInFrames], panX, {
    extrapolateRight: 'clamp',
  });
  const translateY = interpolate(frame, [0, durationInFrames], panY, {
    extrapolateRight: 'clamp',
  });

  const tone = BADGE_TONES[badgeTone];

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        borderRadius: compact ? 16 : 20,
        overflow: 'hidden',
        border: `1px solid ${THEME.colors.borderNavyStrong}`,
        backgroundColor: THEME.colors.surfaceDarkest,
        boxShadow: '0 28px 80px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(255,255,255,0.05)',
        display: 'flex',
        flexDirection: 'column',
        transform: `translateY(${interpolate(enter, [0, 1], [18, 0])}px) scale(${interpolate(
          enter,
          [0, 1],
          [0.985, 1]
        )})`,
        opacity: interpolate(enter, [0, 1], [0.25, 1]),
      }}
    >
      {/* Clean enterprise browser chrome */}
      <div
        style={{
          height: compact ? 38 : 44,
          backgroundColor: THEME.colors.surfaceNavyRaised,
          borderBottom: `1px solid ${THEME.colors.borderNavy}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: compact ? '0 14px' : '0 18px',
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#ef4444' }} />
          <span style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#f59e0b' }} />
          <span style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#10b981' }} />
          <div
            style={{
              marginLeft: 12,
              padding: '4px 12px',
              borderRadius: 6,
              backgroundColor: 'rgba(6, 13, 27, 0.7)',
              border: `1px solid ${THEME.colors.borderNavy}`,
              fontFamily: THEME.fonts.mono,
              fontSize: compact ? 12 : 13,
              color: THEME.colors.textMuted,
              letterSpacing: '0.01em',
            }}
          >
            {urlBar}
          </div>
        </div>

        {badgeText ? (
          <div
            style={{
              padding: '4px 12px',
              borderRadius: 999,
              backgroundColor: tone.bg,
              border: `1px solid ${tone.border}`,
              fontFamily: THEME.fonts.mono,
              fontSize: compact ? 11 : 12,
              fontWeight: 600,
              color: tone.text,
              letterSpacing: '0.04em',
            }}
          >
            {badgeText}
          </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Img
              src={staticFile('brand/logo-premium.png')}
              style={{ width: 18, height: 18, borderRadius: 4, objectFit: 'cover' }}
            />
            <span
              style={{
                fontFamily: THEME.fonts.mono,
                fontSize: 12,
                color: THEME.colors.textMuted,
              }}
            >
              LIVE REVALIDATION
            </span>
          </div>
        )}
      </div>

      {/* Real product footage viewport */}
      <div style={{ position: 'relative', flex: 1, overflow: 'hidden', backgroundColor: THEME.colors.surfaceDarkest }}>
        <AbsoluteFill
          style={{
            transform: `scale(${scale}) translate(${translateX}px, ${translateY}px)`,
            transformOrigin: 'center center',
          }}
        >
          <OffthreadVideo
            src={staticFile(videoSrc)}
            startFrom={Math.round(startAtSeconds * fps)}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: compact ? 'contain' : 'cover',
              objectPosition: compact ? 'center center' : 'top center',
            }}
          />
        </AbsoluteFill>
      </div>
    </div>
  );
};
