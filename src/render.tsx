import './mantine.css';
import './global.css';
import { StrictMode, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import App from './App';
import { keepPlace } from './place';
import { SiteThemeProvider } from './siteTheme';

const font = '1em Outfit';

/** Waits for the font so the text doesn't move when it turns up, but only for a moment. */
const fontOrTimeout = () =>
  Promise.race([document.fonts.load(font).catch(() => {}), new Promise((resolve) => setTimeout(resolve, 300))]);

/**
 * Mounts any page inside the site's theme. The font is nearly always in by now (vite.config.ts gets it ready), so
 * it's drawn straight away, and all in one go so there's a whole page to scroll for keepPlace.
 */
export async function mount(page: ReactNode) {
  if (!document.fonts.check(font)) await fontOrTimeout();
  const root = createRoot(document.getElementById('root')!);
  flushSync(() =>
    root.render(
      <StrictMode>
        <SiteThemeProvider>{page}</SiteThemeProvider>
      </StrictMode>,
    ),
  );
  keepPlace();
}

export function render(props: Parameters<typeof App>[0]) {
  mount(<App {...props} />);
}
