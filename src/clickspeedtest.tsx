import { Badge, Button, Group, SimpleGrid, Stack, Text } from '@mantine/core';
import { IconBrandGithub, IconBrandWindows, IconDownload, IconHandClick } from '@tabler/icons-react';
import { mount } from './render';
import KofiButton from './KofiButton';
import Panel from './Panel';
import Steps from './Steps';
import Subpage from './Subpage';
import appClasses from './App.module.css';
import classes from './Subpage.module.css';

const repo = 'https://github.com/urmamge/cps-tester';
/** Always the newest release's files. The file names stay cps-tester because the updater looks for them. */
const latest = `${repo}/releases/latest/download`;

const how = [
  'Pick a time from 0.5 to 15 seconds and start clicking. The first click starts the timer',
  'When it’s done, stop for a moment and click again to start again',
  'Drag test shows how many clicks you got in each drag, with your average and best. Clicks within 100ms of each other count as one drag',
  'The button on the right switches between left and right click',
  'Scores aren’t saved anywhere, so they’re gone when you switch something or close it',
];

const install = [
  <>
    <b>Windows:</b> download <b>CPS-Tester.exe</b> and run it, there’s no installer. Windows might warn you the first
    time because it isn’t signed with a paid certificate. Click <b>More info</b>, then <b>Run anyway</b>.
  </>,
  <>
    <b>Linux:</b> download <b>cps-tester-linux-x64.tar.gz</b>, unpack it and run{' '}
    <code className={classes.path}>./install.sh</code> to add it to your app menu.
  </>,
  <>
    It checks for a new version when you open it and downloads it in the background. Click the line that shows up at
    the bottom to restart into it, or it goes in the next time you open the app. Updates on Linux need{' '}
    <code className={classes.path}>curl</code>, which you most likely have already.
  </>,
];

/** matthewhearst.com/apps/clickspeedtest */
mount(
  <Subpage
    back={{ href: '/apps/', label: 'Back to apps' }}
    action={<KofiButton />}
    eyebrow="windows & linux app"
    title="Click Speed Test"
    intro="A tiny CPS test and drag click counter. It’s a cut down version of Drag Trainer, for when you just want a small window to click in."
  >
    <Stack gap={48}>
      <Group gap="lg" justify="center">
        <img src="/screenshots/clickspeedtest-timed.png" alt="A 1 second CPS test: 8 clicks, 8.0 CPS" width={299} height={300} className={classes.smallShot} />
        <img
          src="/screenshots/clickspeedtest-drag.png"
          alt="Drag test: 7 clicks in the last drag, with a bar for each drag and the average and best"
          width={299}
          height={300}
          className={classes.smallShot}
        />
      </Group>

      <Group gap="sm">
        <Button component="a" href={`${latest}/CPS-Tester.exe`} color="accent" size="md" leftSection={<IconBrandWindows size={18} />}>
          Download for Windows
        </Button>
        <Button component="a" href={`${latest}/cps-tester-linux-x64.tar.gz`} color="accent" variant="outline" size="md" leftSection={<IconDownload size={18} />}>
          Download for Linux
        </Button>
        <Button component="a" href={repo} target="_blank" rel="noopener noreferrer" color="secondary.6" size="md" leftSection={<IconBrandGithub size={18} />}>
          View on GitHub
        </Button>
        <Badge variant="outline" color="gray" size="lg" className={appClasses.label}>
          Free & open source
        </Badge>
      </Group>

      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="lg">
        <Panel title="How it works" lines={how} />
        <Panel title="Install">
          <Steps steps={install} />
        </Panel>
      </SimpleGrid>

      <Panel title="Drag clicking on Linux">
        <Text c="dark.1" size="sm">
          Most Linux desktops ignore clicks that come really close together, in case they’re from a worn out mouse button.
          That also eats drag clicks, in every app. If your drags come out a lot shorter than they should, put this in{' '}
          <code className={classes.path}>/etc/libinput/local-overrides.quirks</code> and restart:
        </Text>
        <code className={`${classes.command} ${classes.fileBlock}`}>
          {'[Drag clicking]\nMatchUdevType=mouse\nModelBouncingKeys=1'}
        </code>
      </Panel>

      <Panel title="The bigger version">
        <Text c="dark.1" size="sm" mb="md">
          Drag Trainer is the big version for Windows: a coach that tells you what went wrong in each drag, practice
          reminders and hand tracking.
        </Text>
        <Button component="a" href="/apps/dragtrainer/" color="secondary.6" size="sm" leftSection={<IconHandClick size={16} />}>
          Drag Trainer
        </Button>
      </Panel>
    </Stack>
  </Subpage>,
);
