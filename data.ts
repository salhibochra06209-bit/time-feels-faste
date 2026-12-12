export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TRANSITION_FRAMES = 30;

export type SceneData = {
  eyebrow: string;
  lines: string[];
  body: string;
  footer: string;
  seconds: number;
  clock?: boolean;
};

// Original text and scene order, preserved from the HTML project.
export const SCENES: SceneData[] = [
  {
    eyebrow: 'A question about time',
    lines: ['Why Does Time', 'Feel Faster', 'As We Grow Older?'],
    body: 'Something strange happens as the years pass...',
    footer: 'THE HIDDEN SIDE OF EVERYTHING',
    seconds: 6.5,
    clock: true,
  },
  {
    eyebrow: 'Remember childhood?',
    lines: ['When You Were Young,', 'One Summer Felt', 'Like Forever.'],
    body: 'Every day brought something new. Every experience felt like a discovery.',
    footer: '01 — MEMORY',
    seconds: 6.5,
  },
  {
    eyebrow: 'But something changes',
    lines: ['Now, A Whole Year', 'Can Feel Like', 'A Single Moment.'],
    body: 'Months disappear into routines. Days begin to feel familiar.',
    footer: '02 — PERCEPTION',
    seconds: 6.5,
  },
  {
    eyebrow: 'One possible explanation',
    lines: ['Your Brain', 'Remembers', 'Experiences.'],
    body: 'New and unusual experiences can create richer, more distinctive memories.',
    footer: '03 — THE HUMAN MIND',
    seconds: 7.5,
  },
  {
    eyebrow: 'Think about it',
    lines: ['When Life Becomes', 'A Routine,', 'Time May Seem To Fly.'],
    body: 'Fewer distinct memories can make a period feel shorter when you look back.',
    footer: '04 — REFLECTION',
    seconds: 7.5,
  },
  {
    eyebrow: 'A final thought',
    lines: ['Maybe The Secret', 'Is Not To Find', 'More Time...'],
    body: 'But to fill the time you have with experiences worth remembering.',
    footer: 'THE HIDDEN SIDE OF EVERYTHING',
    seconds: 6.5,
  },
];

export const sceneFrames = (s: SceneData) => Math.round(s.seconds * FPS);

// Transitions overlap scenes, so subtract them from the total.
export const TOTAL_FRAMES =
  SCENES.reduce((sum, s) => sum + sceneFrames(s), 0) -
  (SCENES.length - 1) * TRANSITION_FRAMES;
