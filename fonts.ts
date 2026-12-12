import {loadFont as loadSerif} from '@remotion/google-fonts/PlayfairDisplay';
import {loadFont as loadSans} from '@remotion/google-fonts/Inter';

const serif = loadSerif('normal', {weights: ['400'], subsets: ['latin']});
const sans = loadSans('normal', {weights: ['400', '500'], subsets: ['latin']});

export const SERIF = `${serif.fontFamily}, Georgia, serif`;
export const SANS = `${sans.fontFamily}, Arial, sans-serif`;
