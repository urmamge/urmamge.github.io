import { Button, Group, Stack, Text, Title } from '@mantine/core';
import { IconDownload } from '@tabler/icons-react';
import type { ReactNode } from 'react';
import { mount } from './render';
import KofiButton from './KofiButton';
import Subpage from './Subpage';
import classes from './Subpage.module.css';

const download = 'https://github.com/urmamge/drag-trainer/releases/download/v1.1.3/Drag-Trainer.exe';

/** Condensed from the drag-trainer README's "Hand tracking setup". */
const setup = [
  <>
    <b>Connect your phone as a camera.</b> On Windows 11 with Android, link your phone in Settings → Bluetooth &
    devices → Mobile devices. On any phone, a free webcam app like Iriun Webcam, DroidCam or Camo works. Turn on the highest
    frame rate it offers.
  </>,
  <>
    <b>Place it</b> on its side, level with the top of your mouse and 20–30cm away, filming your clicking finger
    side-on. Keep your whole hand in shot, use good lighting, and prop it up so it can’t move.
  </>,
  <>
    In Drag Trainer, click <b>Hand tracking</b>, pick your phone and its frame rate (30 to 240fps, as high as your
    camera can do), and press <b>Start camera</b>.
  </>,
  <>
    <b>Calibrate</b> with <b>Mark back</b> and <b>Mark front</b>, as explained above.
  </>,
  <>
    Optionally tick <b>Record my drags</b>, then drag in Drag practice mode or a practice session.
  </>,
];

/** Each step of the hand tracking, in the order it happens. */
const steps: { title: string; body: ReactNode[]; image?: { src: string; width: number; height: number; alt: string } }[] = [
  {
    title: 'It finds your hand in the video',
    body: [
      <>
        Drag Trainer uses <b>MediaPipe</b>, a free hand tracker made by Google. It looks at every frame of the video, up
        to the frame rate you pick in the Hand tracking panel, and finds 21 points on your hand: your wrist, every knuckle and every fingertip. Join the
        dots and you get a stick-figure skeleton of your hand, which you can see drawn over the camera preview.
      </>,
      <>
        The part that matters most for drag clicking is your clicking finger, from its middle knuckle to its tip, so
        that’s drawn in green.
      </>,
    ],
    image: {
      src: '/screenshots/dragtrainer-ht-tracking.png',
      width: 960,
      height: 540,
      alt: 'A hand on a mouse with the tracked hand skeleton drawn over it, the clicking finger in green',
    },
  },
  {
    title: 'You show it where the button is',
    body: [
      <>
        The camera can see your hand, but it has no idea where your mouse button is. So you calibrate: press{' '}
        <b>Mark back</b> and hold your fingertip on the back of the button during the 3 second countdown, then press{' '}
        <b>Mark front</b> and do the same on the front edge.
      </>,
      <>
        It takes your fingertip’s position over the last half second of each countdown, so a tiny wobble doesn’t
        throw it off, and draws the button as a dashed orange line. Every measurement after that is made relative to
        that line, which is why you need to calibrate again if the camera moves.
      </>,
    ],
    image: {
      src: '/screenshots/dragtrainer-ht-calibrate.png',
      width: 1044,
      height: 681,
      alt: 'The Hand tracking panel after calibrating, with the Mark back and Mark front buttons and the live camera preview',
    },
  },
  {
    title: 'It matches the video to your clicks',
    body: [
      <>
        Every video frame is stamped with the moment the camera took it, on the same clock as your clicks. When a drag
        ends, the app picks out just the frames from your first click to your last, so it knows exactly what your hand
        was doing during that drag and nothing else.
      </>,
    ],
  },
  {
    title: 'It measures what your finger did',
    body: [
      <>From those frames it works out:</>,
      <>
        <b>Finger angle:</b> how steep your finger is compared with the button. Flat is 0°, pointing straight down is
        90°.
      </>,
      <>
        <b>Start spot:</b> where along the button your fingertip was when the drag began: at the back, in the middle or
        near the front edge.
      </>,
      <>
        <b>Length and speed:</b> how far your fingertip slid along the button and how quickly.
      </>,
      <>
        <b>Lift:</b> whether your fingertip rose off the button partway through, which usually means the clicks stop.
      </>,
      <>
        <b>Steadiness:</b> how much your finger angle changed during the drag.
      </>,
      <>
        Distances are measured in “hand sizes” rather than pixels, so it doesn’t matter how close the camera is. To show
        them in cm it assumes an average hand, which is why the cm numbers are only rough.
      </>,
    ],
  },
  {
    title: 'It learns what works for you',
    body: [
      <>
        Before it knows you, the coach gives general tips, like “your finger is quite flat, try tilting it up towards
        45°”.
      </>,
      <>
        After 8 tracked drags it switches to comparing you with yourself. It sorts your drags by how many clicks they
        got, then compares the best third with the worst third. If your best drags start nearer the front, or with a
        steeper finger, it tells you, and puts a green circle on the preview where your best drags start.
      </>,
      <>
        There’s no single right way to drag click, because every finger and mouse is different. Learning from your own
        best drags means the tips fit you, not someone else.
      </>,
    ],
    image: {
      src: '/screenshots/dragtrainer-ht-coach.png',
      width: 1044,
      height: 681,
      alt: 'The coach after 15 tracked drags, comparing the best drags with the worst and saying where the best ones start',
    },
  },
  {
    title: 'It can replay your drags (if you want)',
    body: [
      <>
        If you tick <b>Record my drags</b>, it keeps the last few seconds of small video frames in memory. When a drag
        ranks among your 3 best or 3 worst of the session, those frames are saved on your PC along with what made that
        drag good or bad. Open <b>Replays</b> to watch them back in slow motion or frame by frame, with every click
        marked.
      </>,
      <>
        Each marking (hand, finger, button line, target spot and click flash) can be switched on or off, or hide them all
        to see just your hand. Clips from your last 10 sessions are kept, and you can delete them all from the Replays
        screen.
      </>,
    ],
    image: {
      src: '/screenshots/dragtrainer-ht-replay.png',
      width: 1044,
      height: 681,
      alt: 'The Replays screen playing back a best drag frame by frame, with the click flash and what made it a good drag',
    },
  },
];

const limits = [
  'It can’t see how hard you’re pressing or the vibration in your finger, and those matter a lot. If your best and worst drags look the same on camera, the difference is probably pressure, and it’ll tell you so',
  'It needs a side-on view of your hand, so a webcam pointed at your face won’t work. A phone propped up beside your mouse works best',
  'Fast drags need a good frame rate. Bright lighting and the highest frame rate your camera supports help',
];

const privacy = [
  'Everything happens on your PC. The hand tracker is built into the app, so the video is never uploaded anywhere',
  'Nothing is recorded unless you tick Record my drags, and then it only keeps short clips of your 3 best and 3 worst drags on your PC',
  'The camera is only on while you’re using hand tracking, and the microphone is never used',
];

function Points({ lines }: { lines: string[] }) {
  return (
    <Stack gap="sm">
      {lines.map((line) => (
        <Text key={line} c="dark.1" size="sm">
          {line}
        </Text>
      ))}
    </Stack>
  );
}

/** matthewhearst.com/apps/dragtrainer/handtracking */
mount(
  <Subpage
    back={{ href: '/apps/dragtrainer/', label: 'Back to Drag Trainer' }}
    action={<KofiButton />}
    eyebrow="drag trainer v1.1"
    title="How hand tracking works"
    intro="Drag Trainer v1.1 can watch your hand through a camera and tell you what your finger did on every drag. Here’s how it does that, without the maths."
  >
    <Stack gap={48}>
      <Text c="dark.2" size="sm" maw={640}>
        <b>Work in progress:</b> hand tracking is still being improved, with better optimisation and bug fixes coming in
        future updates.
      </Text>

      <Stack gap="lg">
        {steps.map((step, i) => (
          <div key={step.title} className={classes.panel}>
            <div className={classes.step}>
              <span className={classes.stepNumber}>{i + 1}</span>
              <Stack gap="sm" style={{ minWidth: 0 }}>
                <Title order={2} fz="h4" pt={2}>
                  {step.title}
                </Title>
                {step.body.map((line, j) => (
                  <Text key={j} c="dark.1" size="sm">
                    {line}
                  </Text>
                ))}
                {step.image && <img {...step.image} className={classes.screenshot} />}
              </Stack>
            </div>
          </div>
        ))}
      </Stack>

      <div className={classes.panel}>
        <Title order={2} fz="h4" mb="md">
          Setting it up
        </Title>
        <Stack gap="md">
          {setup.map((step, i) => (
            <div key={i} className={classes.step}>
              <span className={classes.stepNumber}>{i + 1}</span>
              <Text c="dark.1" size="sm" pt={4} style={{ minWidth: 0 }}>
                {step}
              </Text>
            </div>
          ))}
        </Stack>
      </div>

      <div className={classes.panel}>
        <Title order={2} fz="h4" mb="md">
          What it can’t see
        </Title>
        <Points lines={limits} />
      </div>

      <div className={classes.panel}>
        <Title order={2} fz="h4" mb="md">
          Your privacy
        </Title>
        <Points lines={privacy} />
      </div>

      <Group gap="sm">
        <Button component="a" href={download} color="accent" autoContrast size="md" leftSection={<IconDownload size={18} />}>
          Download v1.1.3
        </Button>
      </Group>
    </Stack>
  </Subpage>,
);
