import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {SceneData} from './data';
import {SANS, SERIF} from './fonts';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const reveal = (frame: number, delay: number, duration = 28) =>
  interpolate(frame, [delay, delay + duration], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });

export const Scene: React.FC<{data: SceneData; durationInFrames: number}> = ({
  data,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();

  // Slow cinematic push-in on the atmosphere (original: scale 1 -> 1.2)
  const bgScale = interpolate(frame, [0, durationInFrames], [1, 1.2], clamp);
  // Floating light (original: 7s alternate, translateY -70px, scale 1.3)
  const floatT = (Math.sin((frame / 210) * Math.PI - Math.PI / 2) + 1) / 2;
  const lightY = -140 * floatT;
  const lightScale = 1 + 0.3 * floatT;

  const eyebrowP = reveal(frame, 6);
  const clockP = reveal(frame, 10, 36);
  const bodyP = reveal(frame, 14 + data.lines.length * 8 + 14);
  const footerP = reveal(frame, 14 + data.lines.length * 8 + 30);

  // Slow drift of the whole text block for a subtle camera feel
  const drift = interpolate(frame, [0, durationInFrames], [14, -14], clamp);

  return (
    <AbsoluteFill style={{background: '#10151a', overflow: 'hidden'}}>
      {/* Atmosphere */}
      <AbsoluteFill
        style={{
          inset: '-20%',
          width: '140%',
          height: '140%',
          transform: `scale(${bgScale})`,
          background:
            'radial-gradient(circle at 50% 40%, #a18a6b55, transparent 35%), linear-gradient(160deg, #18202a, #050608 75%)',
        }}
      />

      {/* Floating light */}
      <div
        style={{
          position: 'absolute',
          left: 540 - 250,
          top: 760,
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: '#b79a7030',
          filter: 'blur(140px)',
          transform: `translateY(${lightY}px) scale(${lightScale})`,
        }}
      />

      {/* Content */}
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          padding: 80,
          color: 'white',
          transform: `translateY(${drift}px)`,
        }}
      >
        <div
          style={{
            fontFamily: SANS,
            fontWeight: 500,
            letterSpacing: 10,
            fontSize: 24,
            color: '#c5a77d',
            textTransform: 'uppercase',
            marginBottom: 60,
            opacity: eyebrowP,
            transform: `translateY(${(1 - eyebrowP) * 30}px)`,
          }}
        >
          {data.eyebrow}
        </div>

        {data.clock && (
          <div
            style={{
              fontSize: 230,
              lineHeight: 1,
              color: '#d4b58c',
              marginBottom: 70,
              opacity: clockP,
              transform: `scale(${0.8 + 0.2 * clockP}) rotate(${(frame / 600) * 360}deg)`,
              filter: 'drop-shadow(0 0 50px #b89b6b66)',
              fontFamily: 'sans-serif',
            }}
          >
            ◷
          </div>
        )}

        <div style={{fontFamily: SERIF, fontSize: 78, lineHeight: 1.18}}>
          {data.lines.map((line, i) => {
            const p = reveal(frame, 14 + i * 8, 32);
            return (
              <div
                key={i}
                style={{
                  whiteSpace: 'nowrap',
                  opacity: p,
                  transform: `translateY(${(1 - p) * 50}px)`,
                  filter: `blur(${(1 - p) * 14}px)`,
                  textShadow: '0 10px 60px #000',
                }}
              >
                {line}
              </div>
            );
          })}
        </div>

        <p
          style={{
            fontFamily: SANS,
            fontSize: 36,
            lineHeight: 1.7,
            color: '#dedbd5',
            marginTop: 50,
            maxWidth: 800,
            opacity: bodyP,
            transform: `translateY(${(1 - bodyP) * 30}px)`,
          }}
        >
          {data.body}
        </p>
      </AbsoluteFill>

      {/* Footer */}
      <div
        style={{
          position: 'absolute',
          bottom: 190, // keeps clear of Shorts UI overlays
          width: '100%',
          textAlign: 'center',
          fontFamily: SANS,
          fontSize: 20,
          letterSpacing: 8,
          color: '#b6a58d',
          opacity: footerP,
        }}
      >
        {data.footer}
      </div>
    </AbsoluteFill>
  );
};
