/** What goes on each page's link preview image (the card shown when the link is shared). */
export interface OgPage {
  /** The page's HTML file, relative to the project root. */
  html: string;
  /** Small label above the title. */
  eyebrow: string;
  title: string;
  /** A line or two under the title. */
  text: string;
  /** A Tabler outline icon name, or 'face' for the Minecraft skin face. */
  icon: string;
  /** 'online' uses the pixel font like /urmamge, 'lost' is the 404 page, 'died' is /youdiedmc. */
  theme?: 'online' | 'lost' | 'died';
  /**
   * A live preview image drawn elsewhere instead of one rendered into public/og (npm run og skips it).
   * The wishlist uses its Worker, which draws this same card design with the top item on the list.
   */
  imageUrl?: string;
}

export const siteUrl = 'https://matthewhearst.com';

/** Every page on the site. The build fails if a page is missing here, so add new pages to this list. */
export const ogPages: OgPage[] = [
  {
    html: 'portfolio/index.html',
    eyebrow: "hi, i'm",
    title: 'Matthew Hearst',
    text: "Software Engineering student at Queen's University Belfast. I make desktop apps, Discord bots and OBS plugins.",
    icon: 'face',
  },
  {
    html: 'urmamge/index.html',
    eyebrow: "hi, i'm",
    title: 'urmamge',
    text: 'Freelance video editor for long-form and short-form videos, editing in DaVinci Resolve.',
    icon: 'face',
    theme: 'online',
  },
  {
    html: 'plugins/index.html',
    eyebrow: 'plugins',
    title: 'Plugins',
    text: "Plugins I've made.",
    icon: 'puzzle',
  },
  {
    html: 'plugins/spotifyoverlay/index.html',
    eyebrow: 'obs plugin',
    title: 'Spotify Overlay',
    text: 'Shows the song playing in Spotify on your stream. No Spotify login or API key needed.',
    icon: 'brand-spotify',
  },
  {
    html: 'plugins/beatmarker/index.html',
    eyebrow: 'davinci resolve plugin',
    title: 'DaVinci Beat Marker',
    text: 'Puts beat and bar markers on your song clip so your cuts snap to the music.',
    icon: 'metronome',
  },
  {
    html: 'apps/index.html',
    eyebrow: 'apps',
    title: 'Apps',
    text: "Apps I've made.",
    icon: 'apps',
  },
  {
    html: 'apps/rankedstats/index.html',
    eyebrow: 'windows & linux app',
    title: 'Ranked Stats',
    text: 'MCSR Ranked stats with splits, private rooms, comparisons and OBS overlays.',
    icon: 'chart-bar',
  },
  {
    html: 'apps/clickspeedtest/index.html',
    eyebrow: 'windows & linux app',
    title: 'Click Speed Test',
    text: 'A tiny CPS test and drag click counter.',
    icon: 'click',
  },
  {
    html: 'apps/doctoaudio/index.html',
    eyebrow: 'windows app',
    title: 'Doc to Audio',
    text: 'Right-click a PDF, Word, text or Markdown file to turn it into an MP3.',
    icon: 'headphones',
  },
  {
    html: 'apps/calorietrackerv2/index.html',
    eyebrow: 'windows app',
    title: 'Calorie Tracker v2',
    text: 'Log what you eat and keep track of calories, protein, carbs and fat.',
    icon: 'salad',
  },
  {
    html: 'apps/dragtrainer/index.html',
    eyebrow: 'windows app',
    title: 'Drag Trainer',
    text: 'Learn to drag click, with a click counter for every drag, a coach, practice reminders and hand tracking.',
    icon: 'hand-click',
  },
  {
    html: 'apps/dragtrainer/handtracking/index.html',
    eyebrow: 'drag trainer v1.1',
    title: 'How hand tracking works',
    text: 'How Drag Trainer watches your hand through a camera and works out what your finger did on every drag.',
    icon: 'hand-finger',
  },
  {
    html: 'apps/chatplus/index.html',
    eyebrow: 'windows & linux app',
    title: 'Chat+',
    text: 'Twitch and YouTube chat in one window, with a built-in OBS overlay.',
    icon: 'messages',
  },
  {
    html: 'apps/streammanager/index.html',
    eyebrow: 'windows & linux app',
    title: 'Stream Manager',
    text: 'Chat+ with a screen for changing your title and category on Twitch and YouTube.',
    icon: 'broadcast',
  },
  {
    html: 'apps/chatplus/privacy-policy/index.html',
    eyebrow: 'chat+',
    title: 'Privacy Policy',
    text: 'How Chat+ handles your information.',
    icon: 'shield-lock',
  },
  {
    html: 'apps/chatplus/terms-of-service/index.html',
    eyebrow: 'chat+',
    title: 'Terms of Service',
    text: 'The terms for using Chat+.',
    icon: 'file-text',
  },
  {
    html: 'bots/index.html',
    eyebrow: 'bots',
    title: 'Bots',
    text: "Bots I've made.",
    icon: 'robot',
  },
  {
    html: 'bots/overwatchbot/index.html',
    eyebrow: 'discord bot',
    title: 'Overwatch Bot',
    text: 'The latest Overwatch patch notes in Discord, by role, hero, Stadium, hotfixes or maps.',
    icon: 'device-gamepad-2',
  },
  {
    html: 'bots/overwatchbot/privacy-policy/index.html',
    eyebrow: 'overwatch bot',
    title: 'Privacy Policy',
    text: 'How Overwatch Bot handles your information.',
    icon: 'shield-lock',
  },
  {
    html: 'bots/overwatchbot/terms-of-service/index.html',
    eyebrow: 'overwatch bot',
    title: 'Terms of Service',
    text: 'The terms for using Overwatch Bot.',
    icon: 'file-text',
  },
  {
    html: 'repos/index.html',
    eyebrow: 'repos',
    title: 'Repos',
    text: 'My public GitHub repos.',
    icon: 'folder-code',
  },
  {
    html: 'wishlist/1965265402365051/index.html',
    eyebrow: 'wishlist',
    title: "Matthew's wishlist",
    text: 'Everything I want, from every shop, in one place.',
    icon: 'gift',
    imageUrl: 'https://wishlist-api.matthewhearst.com/og.png',
  },
  {
    html: 'wishlist/1965265402365051/christmastheme/index.html',
    eyebrow: 'christmas wishlist',
    title: "Matthew's wishlist",
    text: 'Everything I want this Christmas, from every shop, in one place.',
    icon: 'gift',
    imageUrl: 'https://wishlist-api.matthewhearst.com/og.png?theme=christmas',
  },
  {
    html: '404.html',
    eyebrow: "hi, i'm",
    title: 'lost',
    text: "This place doesn't exist. Pick somewhere else to go instead.",
    icon: 'face',
    theme: 'lost',
  },
  {
    html: 'youdiedmc/index.html',
    eyebrow: '',
    title: 'You died!',
    text: 'You followed a link that fell out of the world',
    icon: 'skull',
    theme: 'died',
  },
];

/** matthewhearst.com redirects to the portfolio, so it shares its preview. */
const aliases: Record<string, string> = { 'index.html': 'portfolio/index.html' };

export function ogPageFor(html: string): OgPage | undefined {
  const target = aliases[html] ?? html;
  return ogPages.find((page) => page.html === target);
}

/** e.g. 'plugins/spotifyoverlay/index.html' → 'plugins-spotifyoverlay' */
export function ogImageName(page: OgPage): string {
  return page.html.replace(/(\/?index)?\.html$/, '').replaceAll('/', '-');
}

/** The page's public URL, e.g. 'https://matthewhearst.com/plugins/'. */
export function pageUrl(html: string): string {
  return `${siteUrl}/${html.replace(/index\.html$/, '')}`;
}
