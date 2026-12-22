import { Anchor, Badge, Button, Group, Stack, Text } from '@mantine/core';
import { IconBrandGithub, IconDownload, IconMessages } from '@tabler/icons-react';
import { mount } from './render';
import KofiButton from './KofiButton';
import Panel from './Panel';
import Steps from './Steps';
import Subpage from './Subpage';
import appClasses from './App.module.css';
import classes from './Subpage.module.css';

/** Built from Chat+'s repo, and every release has both apps. */
const repo = 'https://github.com/urmamge/chat-plus';
/** The file names have the version in them, so link to the release rather than a file. */
const latestRelease = `${repo}/releases/latest`;

const streamScreen = [
  'One title for Twitch and YouTube, or untick “Same title on both” and give each its own. It counts the characters as you type, since Twitch allows 140 and YouTube only 100',
  'Search for your Twitch category and set your tags',
  'Change the YouTube description and category. It edits the stream that’s live, or your next upcoming one if you haven’t started yet',
  'Save it all as a preset, like one for each game, and load it back next time',
  'Update stream only sends what you’ve changed, and Undo changes puts back what’s on Twitch and YouTube now',
  'Viewer counts for both and the total, updated every minute while you’re live',
  'The chat button at the top opens your chat',
];

const install = [
  <>
    <b>Windows:</b> download <b>Stream.Manager_…_x64-setup.exe</b> from the latest release and run it. If Windows shows{' '}
    <b>Windows protected your PC</b>, click <b>More info</b>, then <b>Run anyway</b>. It’s because the installer isn’t
    code-signed.
  </>,
  <>
    <b>Linux:</b> download the <b>Stream.Manager AppImage</b>, <code className={classes.path}>chmod +x</code> it and run
    it, or install the <b>.deb</b> on Debian or Ubuntu.
  </>,
  <>
    <b>Coming from Chat+?</b> Close it before you start Stream Manager, which copies your tabs and settings over the first
    time it opens. Your logins carry over too, but sign out of Twitch and in again once, since changing your stream needs
    one more permission. Then you can uninstall Chat+.
  </>,
  <>
    Sign in under <b>Settings → Accounts</b>. Twitch is one click. YouTube uses your own Google app, so it comes out of
    your own API quota, and the{' '}
    <Anchor href={`${repo}#signing-in-only-needed-to-send-moderate-or-see-your-activity-feed`} target="_blank" rel="noopener noreferrer" c="accent.4" inherit>
      readme
    </Anchor>{' '}
    walks you through setting it up.
  </>,
  <>
    On Linux there’s also an OBS plugin that adds your chat and the Stream screen to OBS as docks. The{' '}
    <Anchor href={`${repo}#download`} target="_blank" rel="noopener noreferrer" c="accent.4" inherit>
      readme
    </Anchor>{' '}
    covers how to install it.
  </>,
];

/** matthewhearst.com/apps/streammanager */
mount(
  <Subpage
    back={{ href: '/apps/', label: 'Back to apps' }}
    action={<KofiButton />}
    eyebrow="windows & linux app"
    title="Stream Manager"
    intro="Chat+ with a Stream screen added, so you can change your title and category on Twitch and YouTube from the same app you read chat in."
  >
    <Stack gap={48}>
      <Group align="flex-start" gap="xl">
        <Stack gap="xs">
          <img
            src="/screenshots/streammanager-stream.png"
            alt="The Stream screen: viewer counts for Twitch, YouTube and both together, one title for both, the Twitch category and tags, the YouTube description and category, and presets"
            width={420}
            height={671}
            className={classes.smallShot}
          />
          <Text c="dark.3" size="xs">
            The Stream screen, showing a made-up stream.
          </Text>
        </Stack>

        <Stack gap="lg" style={{ flex: '1 1 320px' }}>
          <Group gap="sm">
            <Button component="a" href={latestRelease} target="_blank" rel="noopener noreferrer" color="accent" size="md" leftSection={<IconDownload size={18} />}>
              Download
            </Button>
            <Button component="a" href={repo} target="_blank" rel="noopener noreferrer" color="secondary.6" size="md" leftSection={<IconBrandGithub size={18} />}>
              View on GitHub
            </Button>
            <Badge variant="outline" color="gray" size="lg" className={appClasses.label}>
              Windows & Linux
            </Badge>
            <Badge variant="outline" color="gray" size="lg" className={appClasses.label}>
              Free & open source
            </Badge>
          </Group>

          <Text c="dark.2" size="sm">
            It’s on the same release page as Chat+. The files you want start with <b>Stream.Manager</b>. It updates itself
            the same way too, apart from the .deb, which gets a Download button instead.
          </Text>

          <Panel title="The Stream screen" lines={streamScreen} />
        </Stack>
      </Group>

      <Panel title="Stream Manager or Chat+?">
        <Text c="dark.1" size="sm" mb="md">
          Stream Manager has everything that’s in Chat+: Twitch and YouTube chat in one window, moderation, your activity
          feed and the OBS overlay. If you stream, get this one. If you only want the chat, Chat+ is the same thing without
          the Stream screen. Just don’t install both, since they share the overlay and your logins.
        </Text>
        <Button component="a" href="/apps/chatplus/" color="secondary.6" size="sm" leftSection={<IconMessages size={16} />}>
          Chat+
        </Button>
      </Panel>

      <Panel title="Install">
        <Steps steps={install} />
      </Panel>

      <Panel title="Your data">
        <Text c="dark.1" size="sm">
          Same as Chat+: it runs on your PC and talks straight to Twitch and YouTube, and nothing is sent to me. It only
          changes your stream when you press Update stream. The{' '}
          <Anchor href="/apps/chatplus/privacy-policy/" c="accent.4" inherit>
            privacy policy
          </Anchor>{' '}
          covers both apps.
        </Text>
      </Panel>

      <Text c="dark.3" size="xs">
        Stream Manager isn’t affiliated with or endorsed by Twitch or YouTube. It uses YouTube API Services.{' '}
        <Anchor href="/apps/chatplus/privacy-policy/" c="dark.2" inherit>
          Privacy Policy
        </Anchor>{' '}
        ·{' '}
        <Anchor href="/apps/chatplus/terms-of-service/" c="dark.2" inherit>
          Terms of Service
        </Anchor>
      </Text>
    </Stack>
  </Subpage>,
);
