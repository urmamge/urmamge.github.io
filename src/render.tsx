import '@mantine/core/styles.layer.css';
import './global.css';
import { StrictMode, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { SiteThemeProvider } from './siteTheme';

/** Mounts any page inside the site's theme. */
export function mount(page: ReactNode) {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <SiteThemeProvider>{page}</SiteThemeProvider>
    </StrictMode>,
  );
}

export function render(props: Parameters<typeof App>[0]) {
  mount(<App {...props} />);
}
