import { createContext, useContext } from 'react';
import type { Season } from './season';

export interface SiteThemeState {
  /** The theme on screen. */
  season: Season;
  /** What was picked in the footer this visit, or null when it follows the date. */
  picked: Season | null;
  pick: (season: Season | null) => void;
}

/** Filled in by SiteThemeProvider (siteTheme.tsx), which wraps every page. */
export const SiteThemeContext = createContext<SiteThemeState>({ season: 'default', picked: null, pick: () => {} });

export const useSiteTheme = () => useContext(SiteThemeContext);
