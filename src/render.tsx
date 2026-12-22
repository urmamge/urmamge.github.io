import '@mantine/core/styles.layer.css';
import './global.css';
import { StrictMode, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import App from './App';
import { SiteThemeProvider } from './siteTheme';

const font = '1em Outfit';

/** Waits for the font so the text doesn't move when it turns up, but only for a moment. */
const fontOrTimeout = () =>
  Promise.race([document.fonts.load(font).catch(() => {}), new Promise((resolve) => setTimeout(resolve, 300))]);

/**
 * Mounts any page inside the site's theme. The font is nearly always in by now (vite.config.ts gets it ready), so
 * it's drawn straight away. After a refresh Chrome scrolls back to where you were as soon as the page has loaded,
 * and that only works if there's something to scroll.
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
}

export function render(props: Parameters<typeof App>[0]) {
  mount(<App {...props} />);
}
