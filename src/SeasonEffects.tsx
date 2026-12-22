import { useMemo, useSyncExternalStore, type CSSProperties } from 'react';
import type { Effect } from './themes';
import classes from './SeasonEffects.module.css';

// Pixel art, one string per row. '#' is the sprite's colour, 'o' its second colour, anything else is empty.
const art = {
  flake: ['.#.', '###', '.#.'],
  dot: ['#'],
  bat: ['#.....#.#.....#', '##....###....##', '###..#o#o#..###', '###############', '.#############.', '..##..###..##..', '......#.#......'],
  heart: ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...'],
  petal: ['.#.', '#o#', '###', '.#.'],
};

function Pixels({ rows, colour, second }: { rows: string[]; colour: string; second?: string }) {
  return (
    <svg viewBox={`0 0 ${rows[0].length} ${rows.length}`} shapeRendering="crispEdges">
      {rows.flatMap((row, y) =>
        [...row].map((cell, x) =>
          cell === '#' || cell === 'o' ? (
            <rect key={`${x},${y}`} x={x} y={y} width={1} height={1} fill={cell === 'o' ? (second ?? colour) : colour} />
          ) : null,
        ),
      )}
    </svg>
  );
}

/** Same numbers every time, so the effects don't jump about between renders. */
function seeded(seed: number) {
  return (min: number, max: number) => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return min + (((t ^ (t >>> 14)) >>> 0) / 4294967296) * (max - min);
  };
}

interface Sprite {
  rows: string[];
  colour: string;
  second?: string;
  className: string;
  style: CSSProperties & Record<`--${string}`, string>;
}

function sprites(effect: Effect): Sprite[] {
  const rand = seeded(effect.length * 7919);
  const pick = <T,>(list: T[]) => list[Math.floor(rand(0, list.length))];
  const many = (count: number, make: (i: number) => Sprite) => Array.from({ length: count }, (_, i) => make(i));

  switch (effect) {
    case 'snow':
      return many(36, () => {
        const size = rand(3, 8);
        return {
          rows: size > 5 ? art.flake : art.dot,
          colour: '#fff',
          className: classes.fall,
          style: {
            left: `${rand(0, 100)}%`,
            width: size,
            height: size,
            opacity: rand(0.3, 0.8),
            animationDuration: `${rand(10, 22)}s`,
            animationDelay: `-${rand(0, 22)}s`,
            '--drift': `${rand(-40, 40)}px`,
          },
        };
      });
    case 'bats':
      return [16, 23, 31].map((loop, i) => ({
        rows: art.bat,
        colour: 'var(--mantine-color-secondary-7)',
        second: 'var(--mantine-color-accent-4)',
        className: `${classes.fly} ${classes.flap}`,
        style: {
          top: `${[14, 32, 22][i]}vh`,
          width: 45,
          height: 21,
          animationDuration: `${loop}s`,
          animationDelay: `-${[3, 12, 20][i]}s`,
          animationDirection: i === 1 ? 'reverse' : 'normal',
        },
      }));
    case 'hearts':
      return many(9, () => {
        const scale = rand(2, 3.4);
        return {
          rows: art.heart,
          colour: pick(['var(--mantine-color-accent-5)', 'var(--mantine-color-secondary-4)', 'var(--mantine-color-accent-3)']),
          className: classes.rise,
          style: {
            left: `${rand(2, 96)}%`,
            width: 7 * scale,
            height: 6 * scale,
            opacity: rand(0.25, 0.5),
            animationDuration: `${rand(14, 26)}s`,
            animationDelay: `-${rand(0, 26)}s`,
            '--drift': `${rand(-60, 60)}px`,
          },
        };
      });
    case 'petals':
      return many(12, () => {
        const scale = rand(2.5, 4);
        return {
          rows: art.petal,
          colour: pick(['#f4b6c8', '#f8d35a', '#7fd9b6', '#c9b6ea']),
          second: '#fffbe6',
          className: `${classes.fall} ${classes.spin}`,
          style: {
            left: `${rand(0, 100)}%`,
            width: 3 * scale,
            height: 4 * scale,
            opacity: rand(0.35, 0.65),
            animationDuration: `${rand(13, 24)}s`,
            animationDelay: `-${rand(0, 24)}s`,
            '--drift': `${rand(-80, 80)}px`,
            '--turn': `${pick([-1, 1]) * rand(180, 540)}deg`,
          },
        };
      });
  }
}

const reducedMotion = '(prefers-reduced-motion: reduce)';

function useReducedMotion() {
  return useSyncExternalStore(
    (changed) => {
      const query = matchMedia(reducedMotion);
      query.addEventListener('change', changed);
      return () => query.removeEventListener('change', changed);
    },
    () => matchMedia(reducedMotion).matches,
  );
}

/** Snow, bats, hearts or petals drifting behind the page. Left out for anyone who has reduced motion turned on. */
export default function SeasonEffects({ effect }: { effect?: Effect }) {
  const reduce = useReducedMotion();
  const list = useMemo(() => (effect ? sprites(effect) : []), [effect]);
  if (!effect || reduce) return null;

  return (
    <div className={classes.layer} aria-hidden>
      {list.map(({ rows, colour, second, className, style }, i) => (
        <span key={`${effect}-${i}`} className={`${classes.sprite} ${className}`} style={style}>
          <Pixels rows={rows} colour={colour} second={second} />
        </span>
      ))}
    </div>
  );
}
