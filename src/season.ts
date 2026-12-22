// Which theme the site wears on a given day. This runs in the browser twice: compiled into a
// small script in every page's <head> (seasonScript in vite.config.ts) so the right colours
// are there before anything draws, and in the React app for the theme picker. npm test checks it.

export const seasons = ['default', 'halloween', 'christmas', 'easter', 'valentines'] as const;
export type Season = (typeof seasons)[number];

/** Easter Sunday in the Gregorian calendar (the Meeus/Jones/Butcher method). Months start at 1. */
export function easterSunday(year: number): { month: number; day: number } {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const n = h + l - 7 * m + 114;
  return { month: Math.floor(n / 31), day: (n % 31) + 1 };
}

/**
 * The season for a date on the visitor's own calendar: Valentine's 7–14 February, Easter from
 * Palm Sunday to Easter Monday, Halloween all of October, Christmas 1 December to 5 January.
 */
export function seasonFor(date: Date): Season {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  if (month === 2 && day >= 7 && day <= 14) return 'valentines';
  if (month === 10) return 'halloween';
  if (month === 12 || (month === 1 && day <= 5)) return 'christmas';
  const easter = easterSunday(year);
  // Counted in UTC so the clocks going forward in March can't knock a day off.
  const fromEaster = (Date.UTC(year, month - 1, day) - Date.UTC(year, easter.month - 1, easter.day)) / 86_400_000;
  if (fromEaster >= -7 && fromEaster <= 1) return 'easter';
  return 'default';
}

/** The theme to show: the one picked in the footer this visit, if any, otherwise the season. */
export function pickTheme(picked: string | null, now: Date): Season {
  return seasons.includes(picked as Season) ? (picked as Season) : seasonFor(now);
}
