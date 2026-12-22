# urmamge.github.io

My personal website, live at [matthewhearst.com](https://matthewhearst.com). It has my portfolio and a page for each thing I've made, like my bots, plugins and apps.

Built with Vite, React, TypeScript and [Mantine](https://mantine.dev).

## Some pages

| Page | What's on it |
| --- | --- |
| `/portfolio/` | Main page: about me, my projects and socials |
| `/urmamge/` | The "online" version of my portfolio, with my video editing, streams and socials |
| `/repos/` | My public GitHub repos, listed from GitHub every time the site builds |
| `/apps/rankedstats/` | Ranked Stats, an MCSR Ranked stats app for Windows and Linux |
| `/apps/chatplus/` | Chat+, Twitch and YouTube chat in one window with an OBS overlay |
| `/apps/streammanager/` | Stream Manager, Chat+ with a screen for changing your stream's title and category |
| `/apps/dragtrainer/` | Drag Trainer, a Windows app for learning to drag click |
| `/apps/clickspeedtest/` | Click Speed Test, a tiny CPS test and drag click counter |
| `/apps/doctoaudio/` | Doc to Audio, which turns a PDF, Word, text or Markdown file into an MP3 from the right-click menu |
| `/bots/overwatchbot/` | Overwatch Bot, a Discord bot for Overwatch patch notes and hero stats |
| `/plugins/spotifyoverlay/` | Spotify Overlay, an OBS plugin that shows the song playing in Spotify |
| `/plugins/beatmarker/` | DaVinci Beat Marker, a DaVinci Resolve plugin that puts beat and bar markers on your song clip |
| `/calorietracker/` | Web version of my calorie tracker, for logging food and checking my history from anywhere |
| `/youdiedmc/` | A Minecraft death screen with "respawn" buttons to the main pages |

## Adding a project

Add it to `src/projects.ts` and it shows up on its listing page, and on the main pages if it has its own page or it's a site. The Repos page lists what's on GitHub, but uses the names and descriptions from there. If it gets its own page, that's an `index.html` in a folder (the build finds it), a file in `src/`, and an entry in `scripts/og-pages.ts` followed by `npm run og` for its link preview.

## Seasonal themes

The site dresses up for Valentine's (7 to 14 February), Easter (Palm Sunday to Easter Monday), Halloween (all of October) and Christmas (1 December to 5 January), going by the visitor's own date. Each theme has its own skin, colours and a little effect behind the page. They live in `src/themes.ts`, the dates in `src/season.ts` (checked by `npm test`), and the theme picker in the footer or `?theme=halloween` tries one out (the normal one is `default`).
