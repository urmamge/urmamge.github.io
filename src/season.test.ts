import assert from 'node:assert/strict';
import { test } from 'node:test';
import { easterSunday, pickTheme, seasonFor } from './season.ts';

// UK time, so the clocks-going-forward test means the same thing on any machine.
process.env.TZ = 'Europe/London';

test('Easter Sunday', () => {
  const known: [number, number, number][] = [
    [2024, 3, 31],
    [2025, 4, 20],
    [2026, 4, 5],
    [2027, 3, 28],
    [2028, 4, 16],
    [2029, 4, 1],
    [2030, 4, 21],
  ];
  for (const [year, month, day] of known) assert.deepEqual(easterSunday(year), { month, day }, String(year));
});

test('season boundaries', () => {
  const on = (date: string) => seasonFor(new Date(`${date}T12:00:00`));
  assert.equal(on('2027-02-06'), 'default');
  assert.equal(on('2027-02-07'), 'valentines');
  assert.equal(on('2027-02-14'), 'valentines');
  assert.equal(on('2027-02-15'), 'default');
  // Easter 2027 is 28 March, so Palm Sunday is the 21st and Easter Monday the 29th.
  assert.equal(on('2027-03-20'), 'default');
  assert.equal(on('2027-03-21'), 'easter');
  assert.equal(on('2027-03-29'), 'easter');
  assert.equal(on('2027-03-30'), 'default');
  assert.equal(on('2026-09-30'), 'default');
  assert.equal(on('2026-10-01'), 'halloween');
  assert.equal(on('2026-10-31'), 'halloween');
  assert.equal(on('2026-11-01'), 'default');
  assert.equal(on('2026-11-30'), 'default');
  assert.equal(on('2026-12-01'), 'christmas');
  assert.equal(on('2027-01-05'), 'christmas');
  assert.equal(on('2027-01-06'), 'default');
});

test('Easter right after the clocks go forward', () => {
  // UK clocks went forward on 29 March 2026, the Sunday before Easter (5 April).
  assert.equal(seasonFor(new Date('2026-03-28T23:30:00')), 'default');
  assert.equal(seasonFor(new Date('2026-03-29T00:30:00')), 'easter');
  assert.equal(seasonFor(new Date('2026-04-06T23:30:00')), 'easter');
  assert.equal(seasonFor(new Date('2026-04-07T00:30:00')), 'default');
});

test('a theme picked in the footer wins over the season', () => {
  const christmasDay = new Date('2026-12-25T12:00:00');
  assert.equal(pickTheme(null, christmasDay), 'christmas');
  assert.equal(pickTheme('halloween', christmasDay), 'halloween');
  assert.equal(pickTheme('default', christmasDay), 'default');
  assert.equal(pickTheme('nonsense', christmasDay), 'christmas');
});
