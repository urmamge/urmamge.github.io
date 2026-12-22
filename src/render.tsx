import '@mantine/core/styles.layer.css';
import './global.css';
import { StrictMode, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import App from './App';
import { SiteThemeProvider } from './siteTheme';

/**
 * Mounts any page inside the site's theme. It's drawn straight away, because after a refresh Chrome scrolls
 * back to where you were as soon as the page has loaded, and that only works if there's something to scroll.
 */
export function mount(page: ReactNode) {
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
