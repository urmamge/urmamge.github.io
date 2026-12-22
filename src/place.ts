/** Scrolls to somewhere that might not be there yet, because something on the page is still loading. */
function goTo(place: number) {
  scrollTo(0, place);
  let at = scrollY;
  if (at >= place - 1) return;
  // Goes further down as the page grows, until it gets there or they scroll it themselves. After a few seconds
  // they're probably reading, so it leaves them where they are.
  const growing = new ResizeObserver(() => {
    const moved = scrollY !== at;
    if (!moved) scrollTo(0, place);
    at = scrollY;
    if (moved || at >= place - 1) growing.disconnect();
  });
  growing.observe(document.body);
  setTimeout(() => growing.disconnect(), 5000);
}

/**
 * Remembers how far down the page someone was, and goes back there after a refresh or Back. Browsers do this
 * themselves, but only if the page has been drawn by the time they look, and Safari looks too early. Call it when
 * there's something on the page. Anything that turns up in the next few seconds is fine.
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
      goTo(place);
    }
    addEventListener('pagehide', () => sessionStorage.setItem(key, String(scrollY)));
  } catch {
    // Storage can be blocked, and then it's up to the browser.
  }
}
