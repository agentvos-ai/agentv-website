import React from 'react';
import { Composition } from 'remotion';
import { AgentVIntro } from './AgentVIntro';
import { FPS, TOTAL_FRAMES } from './timeline';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="AgentVIntroWebsite"
        component={AgentVIntro}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{
          layout: 'landscape',
          muted: true,
          showCaptions: true,
          ambientSrc: null,
          ambientVolume: 0.14,
        }}
      />
      <Composition
        id="AgentVIntroInvestor"
        component={AgentVIntro}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{
          layout: 'landscape',
          muted: false,
          showCaptions: false,
          ambientSrc: 'audio/AgentV_30s_Ambient_Tech.wav',
          ambientVolume: 0.24,
        }}
      />
      <Composition
        id="AgentVIntroLinkedIn"
        component={AgentVIntro}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={1080}
        height={1350}
        defaultProps={{
          layout: 'portrait',
          muted: false,
          showCaptions: true,
          ambientSrc: 'audio/AgentV_30s_Ambient_Tech.wav',
          ambientVolume: 0.24,
        }}
      />
    </>
  );
};
