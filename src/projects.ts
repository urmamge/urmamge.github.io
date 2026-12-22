import type { Icon } from '@tabler/icons-react';
import {
  IconBrandSpotify,
  IconBroadcast,
  IconChartBar,
  IconClick,
  IconDeviceGamepad2,
  IconDoorExit,
  IconHandClick,
  IconHeadphones,
  IconMessages,
  IconMetronome,
  IconSalad,
  IconTrophy,
  IconWorld,
} from '@tabler/icons-react';

export type Kind = 'app' | 'plugin' | 'bot' | 'site';

export interface Project {
  name: string;
  /** One line for the cards. */
  description: string;
  icon: Icon;
  /** Which listing page it goes on (sites only show on the main pages). */
  kind: Kind;
  /** Its page on this site, if it has one. */
  page?: string;
  /** Where a site lives, for sites that aren't part of this one. */
  url?: string;
  /** Repo name under github.com/urmamge. Its card links here when there's no page or url. */
  repo?: string;
  /** What it runs on, shown on the card. */
  platforms: string[];
  /** The main language. */
  tech: string;
}

/** Everything I've made that's public, in the order the main pages show it. Add new projects here. */
export const projects: Project[] = [
  {
    name: 'Ranked Stats',
    description: 'MCSR Ranked stats with splits, private rooms, comparisons and OBS overlays.',
    icon: IconChartBar,
    kind: 'app',
    page: '/apps/rankedstats/',
    repo: 'ranked-stats',
    platforms: ['Windows', 'Linux'],
    tech: 'Rust',
  },
  {
    name: 'Chat+',
    description: 'Twitch and YouTube chat in one window, with a built-in OBS overlay.',
    icon: IconMessages,
    kind: 'app',
    page: '/apps/chatplus/',
    repo: 'chat-plus',
    platforms: ['Windows', 'Linux'],
    tech: 'Rust',
  },
  {
    // No repo here, it's built from chat-plus and the Repos page lists that as Chat+.
    name: 'Stream Manager',
    description: 'Chat+ with a screen for changing your title and category on Twitch and YouTube.',
    icon: IconBroadcast,
    kind: 'app',
    page: '/apps/streammanager/',
    platforms: ['Windows', 'Linux'],
    tech: 'Rust',
  },
  {
    name: 'Drag Trainer',
    description: 'App for learning to drag click, with a coach, practice reminders and hand tracking.',
    icon: IconHandClick,
    kind: 'app',
    page: '/apps/dragtrainer/',
    repo: 'drag-trainer',
    platforms: ['Windows'],
    tech: 'TypeScript',
  },
  {
    name: 'Click Speed Test',
    description: 'Tiny CPS test and drag click counter.',
    icon: IconClick,
    kind: 'app',
    page: '/apps/clickspeedtest/',
    repo: 'cps-tester',
    platforms: ['Windows', 'Linux'],
    tech: 'Rust',
  },
  {
    name: 'Overwatch Bot',
    description: 'Discord bot that shows the latest Overwatch patch notes and posts new ones in your server.',
    icon: IconDeviceGamepad2,
    kind: 'bot',
    page: '/bots/overwatchbot/',
    repo: 'overwatchbot',
    platforms: ['Discord'],
    tech: 'JavaScript',
  },
  {
    name: 'Spotify Overlay',
    description: 'OBS plugin that shows the song playing in Spotify.',
    icon: IconBrandSpotify,
    kind: 'plugin',
    page: '/plugins/spotifyoverlay/',
    repo: 'obs-spotify-now-playing',
    platforms: ['Windows', 'Linux'],
    tech: 'C++',
  },
  {
    name: 'DaVinci Beat Marker',
    description: 'DaVinci Resolve plugin that puts beat and bar markers on your song clip so cuts snap to the music.',
    icon: IconMetronome,
    kind: 'plugin',
    page: '/plugins/beatmarker/',
    repo: 'davinci-beat-marker-plugin',
    platforms: ['Windows'],
    tech: 'Python',
  },
  {
    name: 'Doc to Audio',
    description: 'Right-click a PDF, Word, text or Markdown file to turn it into an MP3.',
    icon: IconHeadphones,
    kind: 'app',
    page: '/apps/doctoaudio/',
    repo: 'doc-to-audio',
    platforms: ['Windows'],
    tech: 'Python',
  },
  {
    name: 'Calorie Tracker v2',
    description: 'Desktop calorie tracker remade in TypeScript and Mantine.',
    icon: IconSalad,
    kind: 'app',
    page: '/apps/calorietrackerv2/',
    repo: 'daily-nutrition-tracker-v2',
    platforms: ['Windows'],
    tech: 'TypeScript',
  },
  {
    name: 'Leaving Bot',
    description: 'Discord bot that posts a message whenever someone leaves a server.',
    icon: IconDoorExit,
    kind: 'bot',
    repo: 'leavingBot',
    platforms: ['Discord'],
    tech: 'JavaScript',
  },
  {
    name: 'The Rankings',
    description: 'My rankings of takeaways, badminton kit and video games.',
    icon: IconTrophy,
    kind: 'site',
    url: 'https://rankings.matthewhearst.com',
    repo: 'therankings',
    platforms: ['Web'],
    tech: 'JavaScript',
  },
  {
    name: 'Calorie Tracker',
    description: 'Web version of Calorie Tracker v2, synced with the app.',
    icon: IconSalad,
    kind: 'site',
    url: '/calorietracker/',
    repo: 'calorietracker',
    platforms: ['Web'],
    tech: 'TypeScript',
  },
  {
    name: 'matthewhearst.com',
    description: 'This website.',
    icon: IconWorld,
    kind: 'site',
    repo: 'urmamge.github.io',
    platforms: ['Web'],
    tech: 'TypeScript',
  },
];

/** Where a project's card goes: its page, its site, or its repo. */
export function projectHref({ page, url, repo }: Project): string {
  return page ?? url ?? `https://github.com/urmamge/${repo}`;
}

/** Projects with a page of their own, for the grid on the main pages. */
export const featured = projects.filter((project) => project.page);

/** Sites that live outside this one, for the row under the grid. */
export const otherSites = projects.filter((project) => project.kind === 'site' && project.url);

export function projectsOfKind(kind: Kind): Project[] {
  return projects.filter((project) => project.kind === kind);
}
