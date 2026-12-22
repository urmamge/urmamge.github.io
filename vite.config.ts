import { existsSync, globSync, readFileSync } from 'node:fs'
import { relative, resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, transformWithOxc, type Plugin } from 'vite'
import { ogImageName, ogPageFor, pageUrl, siteUrl } from './scripts/og-pages.ts'
import { themes } from './src/themes.ts'

/** Undoes the HTML escaping in text read from a page, since Vite escapes tag attributes itself. */
const unescape = (text: string) =>
  text.replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')

/**
 * Adds link preview (Open Graph) tags to every page, using the page's own <title> and description
 * and its image from public/og. Fails the build if a page has no entry in scripts/og-pages.ts or no image.
 */
function linkPreviews(): Plugin {
  return {
    name: 'link-previews',
    transformIndexHtml(html, ctx) {
      const file = relative(import.meta.dirname, ctx.filename).replaceAll('\\', '/')
      const page = ogPageFor(file)
      if (!page) throw new Error(`${file} has no link preview. Add it to scripts/og-pages.ts and run npm run og.`)
      const image = `og/${ogImageName(page)}.png`
      if (!page.imageUrl && !existsSync(resolve(import.meta.dirname, 'public', image))) {
        throw new Error(`public/${image} is missing. Run npm run og.`)
      }

      const title = unescape(/<title>([^<]*)<\/title>/.exec(html)?.[1] ?? page.title)
      const description = unescape(/<meta name="description" content="([^"]*)"/.exec(html)?.[1] ?? page.text)
      const property = (name: string, content: string) => ({ tag: 'meta', attrs: { property: name, content } })
      const tags = [
        property('og:type', 'website'),
        property('og:site_name', 'Matthew Hearst'),
        property('og:title', title),
        property('og:description', description),
        property('og:image', page.imageUrl ?? `${siteUrl}/${image}`),
        property('og:image:width', '1200'),
        property('og:image:height', '630'),
        property('og:image:alt', `${page.title}: ${page.text}`),
        // The 404 page is served at whatever URL was mistyped, so it has no URL of its own.
        ...(file === '404.html' ? [] : [property('og:url', pageUrl(file))]),
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
      ]
      return tags.map((tag) => ({ ...tag, injectTo: 'head' as const }))
    },
  }
}

/** The wishlist's unlisted path. Changing it breaks links already sent to people. */
const wishlistDir = 'wishlist/1965265402365051'

/**
 * The Christmas wishlist is the normal wishlist page with the Mrs Claus colours, so its own
 * index.html is a stub: this swaps in the main page's HTML with data-theme="christmas".
 */
function christmasWishlist(): Plugin {
  const main = resolve(import.meta.dirname, wishlistDir, 'index.html')
  return {
    name: 'christmas-wishlist',
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        const file = relative(import.meta.dirname, ctx.filename).replaceAll('\\', '/')
        if (file !== `${wishlistDir}/christmastheme/index.html`) return html
        const page = readFileSync(main, 'utf8')
        const themed = page.replace('data-theme="haimiya"', 'data-theme="christmas"')
        if (themed === page) throw new Error(`${wishlistDir}/index.html is missing data-theme="haimiya"`)
        return themed
      },
    },
  }
}

/**
 * A script at the end of every page's <head> that puts the season's background, face and tab
 * icon on the page before it draws, so there's no flash of the normal colours while React loads.
 * It's src/season.ts itself, compiled, so it always agrees with the theme picker and npm test.
 * ?theme=halloween (or any theme, or auto) picks a theme for the rest of the visit, like the picker.
 * The wishlist has its own themes, so it's left alone.
 */
function seasonScript(): Plugin {
  const looks = Object.fromEntries(
    Object.entries(themes).map(([name, theme]) => [name, [theme.colors.dark[8], theme.skin, theme.favicon]]),
  )
  return {
    name: 'season-script',
    async transformIndexHtml(_html, ctx) {
      const file = relative(import.meta.dirname, ctx.filename).replaceAll('\\', '/')
      if (file.startsWith('wishlist/')) return
      const source = readFileSync(resolve(import.meta.dirname, 'src/season.ts'), 'utf8')
      const { code } = await transformWithOxc(source, 'season.ts')
      const season = code
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/^\s*\/\/.*$/gm, '')
        .replace(/^export /gm, '')
        .replace(/\n{2,}/g, '\n')
      const script = `(() => {${season}
const looks = ${JSON.stringify(looks)};
let picked = null;
try {
  const asked = new URLSearchParams(location.search).get('theme');
  if (asked === 'auto') sessionStorage.removeItem('theme');
  else if (asked) sessionStorage.setItem('theme', asked);
  picked = sessionStorage.getItem('theme');
} catch {}
const season = pickTheme(picked, new Date());
const [background, skin, icon] = looks[season];
const root = document.documentElement;
root.dataset.season = season;
root.style.backgroundColor = background;
root.style.colorScheme = 'dark';
root.style.setProperty('--site-skin', 'url(' + skin + ')');
document.querySelector('link[rel="icon"]')?.setAttribute('href', icon);
})();`
      return [{ tag: 'script', children: script, injectTo: 'head' }]
    },
  }
}

/** Every page on the site: each index.html outside node_modules, dist and public, plus the 404 page. */
function findPages(): Record<string, string> {
  const skip = /(^|[\\/])(node_modules|dist|public|\.git)$/
  const files = ['404.html', ...globSync('**/index.html', { cwd: import.meta.dirname, exclude: (path) => skip.test(path) })]
  // e.g. apps/chatplus/privacy-policy/index.html → apps-chatplus-privacy-policy
  return Object.fromEntries(
    files.map((file) => [
      file.replaceAll('\\', '/').replace(/(\/?index)?\.html$/, '').replaceAll('/', '-') || 'main',
      resolve(import.meta.dirname, file),
    ]),
  )
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), christmasWishlist(), seasonScript(), linkPreviews()],
  // Fixed port so the VS Code "Run website" launch config always finds it.
  server: { port: 5173, strictPort: true },
  build: {
    rollupOptions: { input: findPages() },
  },
})
