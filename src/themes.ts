import type { MantineColorsTuple } from '@mantine/core';
import type { Season } from './season.ts';

// Each theme's colours come from the skin it wears, the same way the default ones come from
// the haimiy skin. Plain data, so scripts/og.ts and vite.config.ts can read it too.

/** The little animation behind the page (SeasonEffects.tsx). */
export type Effect = 'snow' | 'bats' | 'hearts' | 'petals';

export interface SiteTheme {
  /** Name in the footer theme picker. */
  label: string;
  /** The skin the face is cut from, served from public/. */
  skin: string;
  /** Tab icon, cut from the same face. */
  favicon: string;
  /**
   * Every theme uses the shades for the same jobs:
   * dark: 0 headings, 1 text, 2 muted text, 3 small labels, 4–5 borders, 6 raised bits, 7 cards, 8 page, 9 deepest.
   * accent: 1–2 pale text, 3 icons, 4 labels and links, 5 hover borders.
   * secondary: 2 links and handles, 3 hover borders, 6 second buttons (white text).
   */
  colors: { dark: MantineColorsTuple; accent: MantineColorsTuple; secondary: MantineColorsTuple };
  /** Shade of accent used for filled buttons. Mantine picks black or white text for it. */
  primaryShade: 4 | 5 | 6;
  effect?: Effect;
}

export const themes: Record<Season, SiteTheme> = {
  // The haimiy skin: navy jacket, silver hair, blush cheeks, blue eyes and tie.
  default: {
    label: 'normal',
    skin: '/skin.png',
    favicon: '/favicon.png',
    colors: {
      dark: [
        '#ebeff2', // shirt highlight
        '#d2d2d2', // hair
        '#c6c8ca', // hair shadow
        '#8b8d9c',
        '#4c5053',
        '#3b3d4c', // jacket highlight
        '#2a2a3c', // jacket
        '#242336', // jacket shadow
        '#1c1b2b',
        '#141320',
      ],
      accent: [
        '#fff4ee',
        '#feeade', // skin
        '#f8dbd2',
        '#f1ccc7',
        '#ebbcbb', // cheeks
        '#e4adaf',
        '#d48f92',
        '#b8737a',
        '#8f5860',
        '#634c44',
      ],
      secondary: [
        '#eaf3fb',
        '#b4d2ea', // eye shine
        '#88c6f5', // eyes
        '#6fa3e3',
        '#5d86d6',
        '#587abc', // tie
        '#536c9b',
        '#455a82',
        '#384969',
        '#2a3850',
      ],
    },
    primaryShade: 4,
  },

  // lady_slayer_halloween: black jacket, pumpkin tie and stripes, purple cuffs.
  halloween: {
    label: 'halloween',
    skin: '/skins/halloween.png',
    favicon: '/favicons/halloween.png',
    colors: {
      dark: [
        '#f3f3f3',
        '#e0e1e3', // hair
        '#c6c8ca', // hair shadow
        '#928e99',
        '#4a4750',
        '#38353d',
        '#323134', // jacket highlight
        '#232125',
        '#1a1a1b', // jacket
        '#111112',
      ],
      accent: [
        '#fff1e5',
        '#fde0c8',
        '#f9cca6', // tie shine
        '#f6b27a',
        '#f39242', // tie
        '#f18327',
        '#e7710f', // tie shadow
        '#c45d0b',
        '#9a4808',
        '#6b3205',
      ],
      secondary: [
        '#f3eafa',
        '#e2cdf2',
        '#c9a4e6',
        '#b083d6',
        '#9a62c4',
        '#7c45a0', // cuffs
        '#6c3c8d',
        '#5d3478', // cuff shadow
        '#4a2960',
        '#351d45',
      ],
    },
    primaryShade: 4,
    effect: 'bats',
  },

  // lady_slayer_xmas_mrs_claus: red coat, cream fur. The green is the tie from lady_slayer_christmas.
  christmas: {
    label: 'christmas',
    skin: '/skins/christmas.png',
    favicon: '/favicons/christmas.png',
    colors: {
      dark: [
        '#fffdf8', // fur
        '#f1e9df',
        '#e8ddd2',
        '#b39a92',
        '#6e3f41',
        '#55292c',
        '#45191d',
        '#381417',
        '#2a0e11',
        '#1c090b',
      ],
      accent: [
        '#fde8ea',
        '#f9c9cd',
        '#f4a3aa',
        '#ef8b93',
        '#ea6f7a',
        '#d63241', // coat highlight
        '#c81e2d', // coat
        '#b12330',
        '#961220', // coat shadow
        '#6e0d17',
      ],
      secondary: [
        '#e8f7ed',
        '#c5ebd2',
        '#9fdcb4',
        '#75ce93', // tie shine
        '#4fb874',
        '#38a15b',
        '#287241', // tie
        '#1f5a33',
        '#174427',
        '#0f2e1a',
      ],
    },
    primaryShade: 6,
    effect: 'snow',
  },

  // lady_slayer_easter: the base skin recoloured in pastels, lilac jacket and mint tie.
  easter: {
    label: 'easter',
    skin: '/skins/easter.png',
    favicon: '/favicons/easter.png',
    colors: {
      dark: [
        '#f6f2fa',
        '#e6e0ee',
        '#d6cfe0',
        '#a197b3',
        '#5a4f6b',
        '#463d56',
        '#3a3248',
        '#30293d',
        '#251f30',
        '#1a1522',
      ],
      accent: [
        '#fffbe6',
        '#fff3c4',
        '#ffe99c',
        '#fde07a',
        '#f8d35a',
        '#f0c33c',
        '#d9a92a',
        '#b08720',
        '#866617',
        '#5c450f',
      ],
      secondary: [
        '#e9faf3',
        '#c9f1e1',
        '#a3e6cc',
        '#7fd9b6',
        '#5cc79e',
        '#3fae84',
        '#297a5c',
        '#236b51',
        '#1a4f3c',
        '#123628',
      ],
    },
    primaryShade: 4,
    effect: 'petals',
  },

  // lady_slayer_valentines_heart_jumper: cream jumper with a red heart, pink sleeves.
  valentines: {
    label: "valentine's",
    skin: '/skins/valentines.png',
    favicon: '/favicons/valentines.png',
    colors: {
      dark: [
        '#fdf5f0',
        '#f1e7e2', // jumper
        '#e6d6d4',
        '#b4979c',
        '#6d3e48',
        '#552d36',
        '#46222b',
        '#3a1b23',
        '#2c131a',
        '#1e0c11',
      ],
      accent: [
        '#fde8ec',
        '#fac9d3',
        '#f5a3b5',
        '#ef849c',
        '#e8647f',
        '#d71e3c', // heart
        '#c11b36',
        '#a6182f',
        '#8a1427',
        '#5e0e1b',
      ],
      secondary: [
        '#fbeef3',
        '#f5d3e0',
        '#ecb5ca',
        '#e29fb8',
        '#db8aa5', // sleeves
        '#c76d8c',
        '#a85472',
        '#8c435e',
        '#6e3449',
        '#4f2434',
      ],
    },
    primaryShade: 6,
    effect: 'hearts',
  },
};
