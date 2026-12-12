import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {
  TransitionSeries,
  linearTiming,
  TransitionPresentation,
} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {wipe} from '@remotion/transitions/wipe';
import {SCENES, TOTAL_FRAMES, TRANSITION_FRAMES, sceneFrames} from './data';
import {Scene} from './Scene';

const timing = linearTiming({
  durationInFrames: TRANSITION_FRAMES,
  easing: Easing.inOut(Easing.cubic),
});

// One transition between each pair of scenes (5 total): cinematic mix.
const transitions: TransitionPresentation<any>[] = [
  fade(),
  slide({direction: 'from-bottom'}),
  fade(),
  wipe({direction: 'from-left'}),
  fade(),
];

export const Video: React.FC = () => {
  const frame = useCurrentFrame(); // global frame
  const progress = interpolate(frame, [0, TOTAL_FRAMES - 1], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{background: '#050608'}}>
      <TransitionSeries>
        {SCENES.flatMap((scene, i) => {
          const duration = sceneFrames(scene);
          const items = [
            <TransitionSeries.Sequence key={`s${i}`} durationInFrames={duration}>
              <Scene data={scene} durationInFrames={duration} />
            </TransitionSeries.Sequence>,
          ];
          if (i < SCENES.length - 1) {
            items.push(
              <TransitionSeries.Transition
                key={`t${i}`}
                presentation={transitions[i]}
                timing={timing}
              />
            );
          }
          return items;
        })}
      </TransitionSeries>

      {/* Vignette for a filmic look */}
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          background:
            'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.55) 100%)',
        }}
      />

      {/* Progress bar */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          height: 6,
          width: `${progress}%`,
          background: '#c8aa7d',
        }}
      />
    </AbsoluteFill>
  );
};
