import type { Icon } from '@tabler/icons-react';
import {
  IconApps,
  IconBrandDiscord,
  IconBrandGithub,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconBrandTwitch,
  IconBrandX,
  IconBrandYoutube,
  IconDeviceGamepad2,
  IconFolderCode,
  IconPuzzle,
  IconRobot,
  IconUserCircle,
} from '@tabler/icons-react';
import type { LiveCheck } from './live';
import { otherSites, projectHref } from './projects';

export interface SiteLink {
  name: string;
  description: string;
  icon: Icon;
  href: string;
}

/** The row under the projects on the main pages: the other main page, then sites that live elsewhere. */
function elsewhereFor(page: 'portfolio' | 'urmamge'): SiteLink[] {
  return [
    page === 'portfolio'
      ? { name: 'Online Portfolio', href: '/urmamge/', description: 'My video editing, streams and socials.', icon: IconUserCircle }
      : { name: 'Portfolio', href: '/portfolio/', description: 'About me and the things I build.', icon: IconUserCircle },
    ...otherSites.map((site) => ({ name: site.name, description: site.description, icon: site.icon, href: projectHref(site) })),
  ];
}

/** matthewhearst.com/portfolio (matthewhearst.com redirects here) */
export const portfolioElsewhere = elsewhereFor('portfolio');

/** matthewhearst.com/urmamge (the original version of the main page) */
export const urmamgeElsewhere = elsewhereFor('urmamge');

export interface Section {
  name: string;
  icon: Icon;
  href: string;
}

/** The listing pages, shown at the bottom of both main pages. */
export const sections: Section[] = [
  { name: 'Plugins', icon: IconPuzzle, href: '/plugins/' },
  { name: 'Bots', icon: IconRobot, href: '/bots/' },
  { name: 'Apps', icon: IconApps, href: '/apps/' },
  { name: 'Repos', icon: IconFolderCode, href: '/repos/' },
];

/** The two main pages then the listing pages, for pages with no back link like the 404 page. */
export const everyPage: Section[] = [
  { name: 'Portfolio', icon: IconUserCircle, href: '/portfolio/' },
  { name: 'urmamge', icon: IconDeviceGamepad2, href: '/urmamge/' },
  ...sections,
];

export interface Social {
  name: string;
  handle: string;
  icon: Icon;
  href: string;
  /** Show a "live" badge on the card while this channel is streaming. */
  live?: LiveCheck;
}

export const github: Social = {
  name: 'GitHub',
  handle: 'urmamge',
  icon: IconBrandGithub,
  href: 'https://github.com/urmamge',
};

/** Socials on the main page: matthewhearst.com/portfolio */
export const portfolioSocials: Social[] = [
  github,
  {
    name: 'LinkedIn',
    handle: 'Matthew Hearst',
    icon: IconBrandLinkedin,
    href: 'https://www.linkedin.com/in/matthew-hearst-57890b405/',
  },
  {
    name: 'Instagram',
    handle: '@matthewhearst1',
    icon: IconBrandInstagram,
    href: 'https://www.instagram.com/matthewhearst1/',
  },
];

/** Socials on matthewhearst.com/urmamge */
export const urmamgeSocials: Social[] = [
  {
    name: 'YouTube',
    handle: '@urmamge',
    icon: IconBrandYoutube,
    href: 'https://www.youtube.com/@urmamge',
    live: { platform: 'youtube', channelId: 'UCAkA3j2Sek-WbeMOK-bEdGA' },
  },
  {
    name: 'Twitch',
    handle: 'urmamge',
    icon: IconBrandTwitch,
    href: 'https://www.twitch.tv/urmamge',
    live: { platform: 'twitch', channel: 'urmamge' },
  },
  { name: 'X', handle: '@urmamge', icon: IconBrandX, href: 'https://x.com/urmamge' },
  { name: 'Discord', handle: "urmamge's server", icon: IconBrandDiscord, href: 'https://discord.gg/T8NVaNEfy8' },
];

export const contactEmail = 'contact@matthewhearst.com';

export const kofiUrl = 'https://ko-fi.com/urmamge';
