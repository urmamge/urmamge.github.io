import { createTheme, MantineProvider } from '@mantine/core';
import { useLayoutEffect, useMemo, useState, type ReactNode } from 'react';
import { pickTheme, type Season } from './season';
import SeasonEffects from './SeasonEffects';
import { SiteThemeContext, type SiteThemeState } from './siteThemeContext';
import { themes, type SiteTheme } from './themes';

/** sessionStorage key for the theme picked in the footer, which lasts until the tab closes. */
const pickedKey = 'theme';

function mantineTheme(theme: SiteTheme) {
  return createTheme({
    primaryColor: 'accent',
    primaryShade: theme.primaryShade,
    colors: theme.colors,
    autoContrast: true,
    fontFamily: 'Outfit, system-ui, sans-serif',
    headings: { fontFamily: 'Outfit, system-ui, sans-serif', fontWeight: '700' },
    defaultRadius: 'md',
  });
}

/** Same job as the script in <head> (seasonScript in vite.config.ts), for when the picker changes theme. */
function showOnPage(season: Season, theme: SiteTheme) {
  const root = document.documentElement;
  root.dataset.season = season;
  root.style.backgroundColor = theme.colors.dark[8];
  root.style.setProperty('--site-skin', `url(${theme.skin})`);
  document.querySelector('link[rel="icon"]')?.setAttribute('href', theme.favicon);
}

function readPicked(): string | null {
  try {
    return sessionStorage.getItem(pickedKey);
  } catch {
    return null;
  }
}

export function SiteThemeProvider({ children }: { children: ReactNode }) {
  const [picked, setPicked] = useState(readPicked);
  // Read once, so the season can't change under someone who leaves the page open past midnight.
  const [today] = useState(() => new Date());
  const season = pickTheme(picked, today);
  const theme = themes[season];
  const mantine = useMemo(() => mantineTheme(theme), [theme]);

  useLayoutEffect(() => showOnPage(season, theme), [season, theme]);

  const state: SiteThemeState = {
    season,
    picked: picked === season ? season : null,
    pick(next) {
      try {
        if (next) sessionStorage.setItem(pickedKey, next);
        else sessionStorage.removeItem(pickedKey);
      } catch {
        // Storage can be blocked. The pick still works until the next page.
      }
      setPicked(next);
    },
  };

  return (
    <SiteThemeContext.Provider value={state}>
      <MantineProvider theme={mantine} forceColorScheme="dark">
        <SeasonEffects effect={theme.effect} />
        {children}
      </MantineProvider>
    </SiteThemeContext.Provider>
  );
}
