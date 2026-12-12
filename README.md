# Why Time Feels Faster — Remotion project (1080×1920, 30fps, 36s)

## Setup
1. Install Node.js 18+ (https://nodejs.org)
2. `npm install`

## Preview
`npm start` — opens Remotion Studio in your browser.

## Render MP4
`npm run build` — outputs `out/video.mp4` (H.264, 1080×1920).

Optional thumbnail: `npm run still`

## Edit
- Text, scene order, timing: `src/data.ts`
- Animations/layout: `src/Scene.tsx`
- Transitions: `src/Video.tsx`

If you see a "version mismatch" error, run `npx remotion upgrade`.
