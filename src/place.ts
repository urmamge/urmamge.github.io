/**
 * Remembers how far down the page someone was, and goes back there after a refresh or Back. Browsers do this
 * themselves, but only if the page has been drawn by the time they look, and Safari looks too early. Call it straight
 * after drawing the page.
 */
export function keepPlace() {
  try {
    // One for each visit in the tab's history, because the same page can be in there twice.
    const key: string = history.state?.place ?? `place ${Date.now()}`;
    history.replaceState({ place: key }, '');
    const place = Number(sessionStorage.getItem(key));
    if (place > 0) {
      // Without this Safari goes back to the top once a refresh has finished.
      history.scrollRestoration = 'manual';
      scrollTo(0, place);
    }
    addEventListener('pagehide', () => sessionStorage.setItem(key, String(scrollY)));
  } catch {
    // Storage can be blocked, and then it's up to the browser.
  }
}
