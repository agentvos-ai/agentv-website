import React from 'react';
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile } from 'remotion';
import { CaptionBar } from './components/CaptionBar';
import { Beat1Problem } from './scenes/Beat1Problem';
import { Beat2VerifyClaims } from './scenes/Beat2VerifyClaims';
import { Beat3StressDivergence } from './scenes/Beat3StressDivergence';
import { Beat4GateCertify } from './scenes/Beat4GateCertify';
import { Beat5BrandClose } from './scenes/Beat5BrandClose';
import { BEATS } from './timeline';

export interface AgentVIntroProps extends Record<string, unknown> {
  layout?: 'landscape' | 'portrait';
  muted?: boolean;
  showCaptions?: boolean;
  ambientSrc?: string | null;
  ambientVolume?: number;
}

export const AgentVIntro: React.FC<AgentVIntroProps> = ({
  layout = 'landscape',
  muted = false,
  showCaptions = true,
  ambientSrc = null,
  ambientVolume = 0.24,
}) => {
  const portrait = layout === 'portrait';

  const getAmbientVolume = (frame: number): number => {
    // Preserve the ambient soundtrack's built-in 16.1 LU dynamic build and fade,
    // keeping a smooth 0.5s fade-in and 1.5s fade-out across the closing brand card.
    const multiplier = interpolate(frame, [0, 15, 855, 900], [0, 1, 1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    return ambientVolume * multiplier;
  };

  return (
    <AbsoluteFill>
      {!muted && <Audio src={staticFile('audio/AgentV_30s_Voiceover.wav')} volume={1.0} />}
      {!muted && ambientSrc ? (
        <Audio src={staticFile(ambientSrc)} volume={getAmbientVolume} />
      ) : null}

      <Sequence from={BEATS[0].startFrame} durationInFrames={BEATS[0].endFrame - BEATS[0].startFrame}>
        <Beat1Problem portrait={portrait} showCaptions={showCaptions} />
      </Sequence>
      <Sequence from={BEATS[1].startFrame} durationInFrames={BEATS[1].endFrame - BEATS[1].startFrame}>
        <Beat2VerifyClaims portrait={portrait} showCaptions={showCaptions} />
      </Sequence>
      <Sequence from={BEATS[2].startFrame} durationInFrames={BEATS[2].endFrame - BEATS[2].startFrame}>
        <Beat3StressDivergence portrait={portrait} showCaptions={showCaptions} />
      </Sequence>
      <Sequence from={BEATS[3].startFrame} durationInFrames={BEATS[3].endFrame - BEATS[3].startFrame}>
        <Beat4GateCertify portrait={portrait} showCaptions={showCaptions} />
      </Sequence>
      <Sequence from={BEATS[4].startFrame} durationInFrames={BEATS[4].endFrame - BEATS[4].startFrame}>
        <Beat5BrandClose portrait={portrait} showCaptions={showCaptions} />
      </Sequence>

      {showCaptions && <CaptionBar portrait={portrait} />}
    </AbsoluteFill>
  );
};
