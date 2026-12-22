import { Anchor, Badge, Button, Group, SimpleGrid, Stack, Text } from '@mantine/core';
import { IconBrandGithub, IconBrandTwitch, IconBrandYoutubeFilled, IconBroadcast, IconDownload } from '@tabler/icons-react';
import { mount } from './render';
import KofiButton from './KofiButton';
import Panel from './Panel';
import Steps from './Steps';
import Subpage from './Subpage';
import appClasses from './App.module.css';
import classes from './Subpage.module.css';

const repo = 'https://github.com/urmamge/chat-plus';
/** The file names have the version in them, so link to the release rather than a file. */
const latestRelease = `${repo}/releases/latest`;

const chat = [
  'Tabs and splits like Chatterino. Each chat is as wide as Twitch’s own chat, and opening another one beside it widens the window instead of squashing them',
  'Read any Twitch or YouTube channel without signing in. Follow a YouTube channel by its @handle and Chat+ joins each new live stream by itself',
  'Combined tabs: your Twitch and YouTube chat in one feed, each message marked with the platform it came from',
  'Send to one platform or both at once. Replies only go to the platform of the message you’re replying to',
  'Moderate from the user card or the right-click menu: delete, timeouts, ban, unban, mod and VIP, plus /ban, /timeout and the other usual commands',
  'Your Twitch activity feed in your own chat, for the stuff that never shows up there otherwise: follows, channel point redemptions, hype trains, shoutouts and charity donations',
  '7TV, BTTV and FFZ emotes, badges, Super Chats, bits, subs, memberships and raids, highlights for your name, ignores, search, tab completion and chat logs',
];

const overlay = [
  'Copy one link into an OBS Browser Source and your combined chat is on stream',
  'Transparent, solid or bubble backgrounds, any Google font, text size, weight, colour and outline',
  'Platform icons (or your own), badges, emotes and timestamps, each on or off',
  'Messages that fade after a set time, a limit on how many are on screen, slide or fade animations',
  'Hide bots, !commands, links or blocked words, and highlighted cards for Super Chats, bits and subs',
  'Right-click a message in Chat+ and choose “Show on stream” to pin it big on the overlay',
  'Several overlay profiles, each with a live preview in Settings, plus custom CSS for anything else',
];

const install = [
  <>
    <b>Windows:</b> download <b>Chat+_…_x64-setup.exe</b> from the latest release and run it. If Windows shows{' '}
    <b>Windows protected your PC</b>, click <b>More info</b>, then <b>Run anyway</b>. It’s because the installer isn’t
    code-signed.
  </>,
  <>
    <b>Linux:</b> download the <b>AppImage</b>, <code className={classes.path}>chmod +x</code> it and run it, or install
    the <b>.deb</b> on Debian or Ubuntu.
  </>,
  <>
    Reading chat needs no account. To send messages, moderate or see your activity feed, sign in under{' '}
    <b>Settings → Accounts</b>. Twitch is one click. YouTube uses your own Google app, so your messages come out of
    your own API quota, and the{' '}
    <Anchor href={`${repo}#signing-in-only-needed-to-send-moderate-or-see-your-activity-feed`} target="_blank" rel="noopener noreferrer" c="accent.4" inherit>
      readme
    </Anchor>{' '}
    walks you through setting it up.
  </>,
  <>
    For the overlay, go to <b>Settings → Overlay → Copy URL</b> and add a Browser Source in OBS with that link.
  </>,
  <>
    On Linux there’s also an OBS plugin that adds your chat to OBS as a dock. The{' '}
    <Anchor href={`${repo}#download`} target="_blank" rel="noopener noreferrer" c="accent.4" inherit>
      readme
    </Anchor>{' '}
    says how to install it.
  </>,
];

type Platform = 'twitch' | 'youtube';

/** The chat in the mock window. Everyone in it is made up. */
const messages: { time: string; platform: Platform; name: string; colour: string; text: string; badge?: string; superChat?: string }[] = [
  { time: '20:14', platform: 'twitch', name: 'toastymcgee', colour: '#ff7f50', text: 'first time catching a stream live, hi' },
  { time: '20:14', platform: 'youtube', name: '@Priya', colour: '#5cc0ff', text: 'is this the same run as yesterday?' },
  { time: '20:15', platform: 'twitch', name: 'nightowl_mod', colour: '#00e07a', text: 'welcome in, the pack is in !game', badge: 'MOD' },
  { time: '20:15', platform: 'twitch', name: 'pixelpanda', colour: '#3d9bff', text: 'that clutch was insane' },
  { time: '20:16', platform: 'youtube', name: '@Sam K', colour: '#fff', text: 'keep it up, love the streams', superChat: '£5.00' },
  { time: '20:16', platform: 'youtube', name: '@bananabread', colour: '#f2d14b', text: 'just got here, what game is this?' },
];

function platformIcon(platform: Platform, onRed = false) {
  return platform === 'twitch' ? (
    <IconBrandTwitch size={15} color="#a970ff" className={classes.cpIcon} />
  ) : (
    <IconBrandYoutubeFilled size={15} color={onRed ? '#fff' : '#ff0033'} className={classes.cpIcon} />
  );
}

/** matthewhearst.com/apps/chatplus */
mount(
  <Subpage
    back={{ href: '/apps/', label: 'Back to apps' }}
    action={<KofiButton />}
    eyebrow="windows & linux app"
    title="Chat+"
    intro="A chat client for streamers. It puts your Twitch and YouTube chats in one window, and shows them on stream with a built-in OBS overlay."
  >
    <Stack gap={48}>
      <Group align="flex-start" gap="xl">
          <Stack gap="xs" w="min(360px, 100%)">
            <div className={classes.cpWindow} aria-label="Preview of a combined Twitch and YouTube tab in Chat+" role="img">
              <div className={classes.cpTabs}>
                <span className={classes.cpTab}>
                  {platformIcon('twitch')}
                  {platformIcon('youtube')}
                  Combined <span className={classes.cpLive} />
                </span>
                <span style={{ color: '#8b8b93' }}>+</span>
              </div>
              <div className={classes.cpHeader}>
                urmamge + @urmamge {platformIcon('twitch')}
                {platformIcon('youtube')}
              </div>
              <div className={classes.cpMessages}>
                {messages.map(({ time, platform, name, colour, text, badge, superChat }) => {
                  const line = (
                    <>
                      {!superChat && <span className={classes.cpTime}>{time}</span>}
                      {platformIcon(platform, Boolean(superChat))}
                      {badge && <span className={classes.cpBadge}>{badge}</span>}
                      <span className={classes.cpName} style={{ color: colour }}>
                        {name}
                      </span>
                      : {text}
                    </>
                  );
                  return superChat ? (
                    <div key={name} className={classes.cpSuper}>
                      <span className={classes.cpSuperAmount}>{superChat} Super Chat</span>
                      {line}
                    </div>
                  ) : (
                    <div key={name}>{line}</div>
                  );
                })}
              </div>
              <div className={classes.cpSend}>
                Send to
                <div className={classes.cpChips}>
                  <span className={classes.cpChip}>Twitch</span>
                  <span className={classes.cpChip}>YouTube</span>
                </div>
                <div className={classes.cpInput}>Send a message…</div>
              </div>
            </div>
            <Text c="dark.3" size="xs">
              A combined tab, showing a made-up chat.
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
            <Group gap="sm">
              <Badge variant="outline" color="gray" size="lg" className={appClasses.label}>
                Windows & Linux
              </Badge>
              <Badge variant="outline" color="gray" size="lg" className={appClasses.label}>
                Free & open source
              </Badge>
            </Group>
          </Group>

          <Text c="dark.2" size="sm">
            It updates itself: a bar at the top says when there’s a new version, and <b>Update and restart</b> puts it in. The
            .deb can’t replace itself, so it gets a Download button instead. You can turn the check off in Settings → About.
          </Text>

          <Panel title="Why I made it">
            <Text c="dark.1" size="sm">
              I stream to Twitch and YouTube, and I like{' '}
              <Anchor href="https://chatterino.com" target="_blank" rel="noopener noreferrer" c="accent.4" inherit>
                Chatterino
              </Anchor>
              , but it only shows Twitch chat and has no overlay. Chat+ keeps what I like about Chatterino and adds YouTube, one
              feed for both chats, and an overlay so the combined chat can go on stream.
            </Text>
          </Panel>
        </Stack>
      </Group>

      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="lg">
        <Panel title="The chat" lines={chat} />
        <Panel title="The overlay" lines={overlay} />
      </SimpleGrid>

      <Stack gap="xs">
        <img
          src="/screenshots/chatplus-overlay.png"
          alt="The overlay's live preview: Twitch and YouTube messages with platform icons, a mod badge and a red Super Chat card"
          width={716}
          height={205}
          className={classes.smallShot}
        />
        <Text c="dark.3" size="xs">
          The overlay’s live preview in Settings, showing Chat+’s test messages.
        </Text>
      </Stack>

      <Panel title="Stream Manager">
        <Text c="dark.1" size="sm" mb="md">
          If you stream, you might want Stream Manager instead. It’s Chat+ with a Stream screen added, where you change your
          title and category on Twitch and YouTube together and see your viewer counts. Only install one of them, since
          they share the overlay and your logins.
        </Text>
        <Button component="a" href="/apps/streammanager/" color="secondary.6" size="sm" leftSection={<IconBroadcast size={16} />}>
          Stream Manager
        </Button>
      </Panel>

      <Panel title="Install">
        <Steps steps={install} />
      </Panel>

      <Panel title="Your data">
        <Text c="dark.1" size="sm">
          Chat+ runs on your PC. It talks straight to Twitch and YouTube, your logins stay in Windows Credential Manager or
          your Linux keyring, and nothing is sent to me: no accounts, analytics or ads. The overlay is only reachable from
          your own PC. The{' '}
          <Anchor href="/apps/chatplus/privacy-policy/" c="accent.4" inherit>
            privacy policy
          </Anchor>{' '}
          has the full list of what it connects to and why.
        </Text>
      </Panel>

      <Text c="dark.3" size="xs">
        Inspired by Chatterino. Chat+ isn’t affiliated with or endorsed by Chatterino, Twitch or YouTube. Chat+ uses YouTube API Services.{' '}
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
