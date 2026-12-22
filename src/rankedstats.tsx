import { Anchor, Badge, Button, Group, SimpleGrid, Stack, Text } from '@mantine/core';
import { IconBrandGithub, IconBrandWindows, IconDownload } from '@tabler/icons-react';
import { mount } from './render';
import KofiButton from './KofiButton';
import Panel from './Panel';
import Steps from './Steps';
import Subpage from './Subpage';
import appClasses from './App.module.css';
import classes from './Subpage.module.css';

const repo = 'https://github.com/urmamge/ranked-stats';
/** Always the newest release's files. */
const latest = `${repo}/releases/latest/download`;

const shows = [
  'Public and private rooms on every player page. Private rooms leave splits with a death or an AFK out of the averages, and death resets never count as deaths',
  'Your splits compared with players at your rank: percentile, how much faster or slower you are, how often you die in each split, and head to head against your opponents, with a radar chart and what to work on',
  'Compare with any rank, or with one other player side by side',
  'The same breakdown for each overworld and bastion type',
  'Match history with a split timeline for every match, and graphs of Elo, finish time and each split over time',
  'Leaderboards, the weekly race and live matches',
  'OBS overlays: a live split timer, averages, Elo and more as a browser source. They only show while MCSR Ranked is open',
  'Save your stats as a PDF, a PNG or a Discord code block',
  'A recap of your year from 3 to 24 December, one slide at a time, with a summary card to share',
];

const windows = [
  <>
    Download <b>ranked-stats.exe</b> and run it. There’s no installer, so keep it wherever you like. Settings has
    Start with Windows if you want it there at login.
  </>,
  <>
    The exe isn’t signed, so the first time Windows might show <b>Windows protected your PC</b>. Click <b>More info</b>,
    then <b>Run anyway</b>.
  </>,
];

const linux = [
  <>
    The <b>AppImage</b>: <code className={classes.path}>chmod +x</code> it and run it, nothing to install. Or the{' '}
    <b>tar.gz</b>: unpack it and run <code className={classes.path}>./install.sh</code>, which adds it to your app menu.
  </>,
  <>
    Both need GTK 3 and an appindicator library for the tray icon. Most desktops have them already, and the{' '}
    <Anchor href={`${repo}#linux`} target="_blank" rel="noopener noreferrer" c="accent.4" inherit>
      readme
    </Anchor>{' '}
    has the install commands if yours doesn’t.
  </>,
];

const data = [
  <>
    Everything stays on your PC, in <code className={classes.path}>%APPDATA%\ranked-stats</code> and{' '}
    <code className={classes.path}>%LOCALAPPDATA%\ranked-stats</code> on Windows and{' '}
    <code className={classes.path}>~/.local/share/ranked-stats</code> on Linux
  </>,
  'It only talks to the MCSR Ranked API, Mojang for skins (or minotar.net if that doesn’t work), GitHub for updates and the shared comparison data, and Google Fonts for the overlays',
  'Your private key, if you add one, only goes to MCSR Ranked, and the overlay server only listens on your own PC',
  'To move to another PC, copy those folders across. From Windows to Linux, everything in both goes in the one folder',
];

/** matthewhearst.com/apps/rankedstats */
mount(
  <Subpage
    back={{ href: '/apps/', label: 'Back to apps' }}
    action={<KofiButton />}
    eyebrow="windows & linux app"
    title="Ranked Stats"
    intro="An app for MCSR Ranked stats. It shows what the Ranked Cards bot does, plus private rooms, which Ranked Cards leaves out, and OBS overlays for streaming."
  >
    <Stack gap={48}>
      <img
        src="/screenshots/rankedstats-overview.png"
        width={1400}
        height={820}
        alt="The overview page: Elo, rank, win rate and personal best for the season and lifetime"
        className={classes.screenshot}
      />

      <Group gap="sm">
        <Button component="a" href={`${latest}/ranked-stats.exe`} color="accent" size="md" leftSection={<IconBrandWindows size={18} />}>
          Download for Windows
        </Button>
        <Button component="a" href={`${latest}/ranked-stats-x86_64.AppImage`} color="accent" variant="outline" size="md" leftSection={<IconDownload size={18} />}>
          Linux AppImage
        </Button>
        <Button component="a" href={repo} target="_blank" rel="noopener noreferrer" color="secondary.6" size="md" leftSection={<IconBrandGithub size={18} />}>
          View on GitHub
        </Button>
        <Badge variant="outline" color="gray" size="lg" className={appClasses.label}>
          Free & open source
        </Badge>
      </Group>

      <Text c="dark.2" size="sm" mt={-32}>
        Also on Linux as a{' '}
        <Anchor href={`${latest}/ranked-stats-linux-x64.tar.gz`} c="accent.4" inherit>
          tar.gz
        </Anchor>
        . It updates itself: it checks GitHub when it starts and once a day, and shows a bar at the top when there’s a new
        version. Every download is checked against a signature before anything’s replaced.
      </Text>

      <Panel title="What it shows" lines={shows} />

      <img
        src="/screenshots/rankedstats-splits.png"
        width={1400}
        height={820}
        alt="The splits page: a radar chart of each split against Netherite players, and a table of times, deaths and head to head results"
        className={classes.screenshot}
      />

      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="lg">
        <Panel title="Install on Windows">
          <Steps steps={windows} />
        </Panel>
        <Panel title="Install on Linux">
          <Steps steps={linux} />
        </Panel>
      </SimpleGrid>

      <Panel title="Comparisons">
        <Text c="dark.1" size="sm">
          Everything comes from the public MCSR Ranked API, which allows 500 requests every 10 minutes. Ranked Cards
          compares you with every ranked match of the season. The app can’t download all of those, so it collects its own
          sample in the background using only spare requests, and keeps it. A new install starts from a shared copy of
          that sample, so it doesn’t start from nothing.
        </Text>
      </Panel>

      <Panel title="Your data" lines={data} />

      <Text c="dark.3" size="xs">
        Ranked Stats isn’t affiliated with or endorsed by MCSR Ranked, Ranked Cards or Mojang.
      </Text>
    </Stack>
  </Subpage>,
);
