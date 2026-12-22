# Tests

Everything matthewhearst.com should do, written as things a visitor would try. They get run in a clean
Linux VM in Chrome, Firefox and Safari's engine before anything big goes live, and a case gets added
whenever a feature does. Firefox only gets tested at desktop size, and Windows has one case of its own.

Ids don't change once they're added, so old test reports still line up.

## All cases

| Area | Case | What it checks | Phone | Desktop |
|---|---|---|:-:|:-:|
| Every page | [pages-load](#pages-load) | Every page opens with no errors, missing files or sideways scrolling | ✓ | ✓ |
| | [pages-match](#pages-match) | Pages look the same in each browser | ✓ | ✓ |
| | [link-previews](#link-previews) | Every page has a title, description and preview picture | ✓ | ✓ |
| | [outside-links](#outside-links) | Links to other sites still work | | ✓ |
| | [small-phone](#small-phone) | Nothing runs off the side on a small phone | ✓ | |
| | [tablet](#tablet) | Nothing gets cut off on a tablet | | ✓ |
| | [tables-on-phone](#tables-on-phone) | Tables can be read on a phone | ✓ | |
| | [zoom-200](#zoom-200) | Still usable zoomed in to 200% | | ✓ |
| | [light-mode-visitor](#light-mode-visitor) | Same dark site for someone who's in light mode | ✓ | ✓ |
| | [fonts-blocked](#fonts-blocked) | Readable if the fonts don't load | ✓ | ✓ |
| | [fonts-in-time](#fonts-in-time) | The fonts are there from the start, so nothing moves | ✓ | ✓ |
| | [steady-loading](#steady-loading) | Pages don't jump around while they load | ✓ | ✓ |
| | [links-in-text](#links-in-text) | Links in the middle of text look like links | ✓ | ✓ |
| | [accessibility-scan](#accessibility-scan) | An automated accessibility check finds nothing | ✓ | ✓ |
| | [windows-edge](#windows-edge) | Every page works in Edge on Windows | ✓ | ✓ |
| | [discord-file](#discord-file) | Discord can still check the site is mine | | ✓ |
| Getting around | [home-redirect](#home-redirect) | matthewhearst.com goes to the portfolio | ✓ | ✓ |
| | [cards-open](#cards-open) | Every card on both main pages goes to the right place | ✓ | ✓ |
| | [back-link-direct](#back-link-direct) | The back link works on a page opened directly | ✓ | ✓ |
| | [back-link-remembers](#back-link-remembers) | The back link returns to the page you came from | ✓ | ✓ |
| | [back-forward-refresh](#back-forward-refresh) | Browser back, forward and refresh work | ✓ | ✓ |
| | [chatplus-streammanager-links](#chatplus-streammanager-links) | Chat+ and Stream Manager link to each other | ✓ | ✓ |
| | [missing-page](#missing-page) | An address that doesn't exist gets the "lost" page | ✓ | ✓ |
| | [died-screen](#died-screen) | The respawn buttons work | ✓ | ✓ |
| Themes | [theme-by-date](#theme-by-date) | The theme follows the date | ✓ | ✓ |
| | [theme-time-zone](#theme-time-zone) | The date is the visitor's, not mine | ✓ | ✓ |
| | [theme-pick](#theme-pick) | Picking a theme in the footer | ✓ | ✓ |
| | [theme-in-link](#theme-in-link) | ?theme= in a link picks a theme | ✓ | ✓ |
| | [theme-no-flash](#theme-no-flash) | No flash of the wrong colours while it's loading | ✓ | ✓ |
| | [theme-no-storage](#theme-no-storage) | Works when the browser blocks storage | ✓ | ✓ |
| | [reduced-motion](#reduced-motion) | No snow for people who turn animations off | ✓ | ✓ |
| Main pages | [contact-buttons](#contact-buttons) | The email and Discord buttons go to me | ✓ | ✓ |
| | [live-badge-twitch](#live-badge-twitch) | Twitch badge shows when I'm live | ✓ | ✓ |
| | [live-badge-youtube](#live-badge-youtube) | YouTube badge shows when I'm live | ✓ | ✓ |
| Project pages | [downloads-work](#downloads-work) | Every download button gets a real file | | ✓ |
| | [download-in-browser](#download-in-browser) | Clicking a download saves the right file | ✓ | ✓ |
| | [release-files-match](#release-files-match) | File names on the page match the latest release | | ✓ |
| | [changelog-loads](#changelog-loads) | Overwatch Bot's changelog loads from GitHub | ✓ | ✓ |
| | [changelog-fails](#changelog-fails) | GitHub being down doesn't break the page | ✓ | ✓ |
| | [repos-list](#repos-list) | Repos shows my public repos | ✓ | ✓ |
| | [legal-pages](#legal-pages) | Policies and terms open | ✓ | ✓ |
| | [autoyoutube-pages](#autoyoutube-pages) | The two autoyoutube pages open | ✓ | ✓ |
| | [commands-copy](#commands-copy) | Install commands can be read and copied | ✓ | ✓ |
| Keyboard | [keyboard-tab](#keyboard-tab) | Everything can be reached with Tab | | ✓ |
| | [theme-menu-keyboard](#theme-menu-keyboard) | The theme menu works without a mouse | | ✓ |
| Connection | [slow-internet](#slow-internet) | Usable on slow 3G | ✓ | ✓ |
| | [offline-halfway](#offline-halfway) | Losing internet halfway through | ✓ | ✓ |
| | [page-size](#page-size) | Pages are a sensible size | | ✓ |
| Wishlist | [wishlist-loads](#wishlist-loads) | The list shows | ✓ | ✓ |
| | [wishlist-empty](#wishlist-empty) | An empty list says so | ✓ | ✓ |
| | [wishlist-mark-bought](#wishlist-mark-bought) | Marking something as bought, and undoing it | ✓ | ✓ |
| | [wishlist-double-click](#wishlist-double-click) | Double-clicking only marks it once | ✓ | ✓ |
| | [wishlist-already-taken](#wishlist-already-taken) | Someone else got there first | ✓ | ✓ |
| | [wishlist-server-down](#wishlist-server-down) | The wishlist server can't be reached | ✓ | ✓ |
| | [wishlist-no-answer](#wishlist-no-answer) | The wishlist server never answers | ✓ | ✓ |
| | [wishlist-buy-offline](#wishlist-buy-offline) | Losing internet while marking something | ✓ | ✓ |
| | [wishlist-lost-reply](#wishlist-lost-reply) | Losing the connection halfway doesn't look like someone else bought it | ✓ | ✓ |
| | [wishlist-odd-names](#wishlist-odd-names) | Awkward names | ✓ | ✓ |
| | [wishlist-broken-picture](#wishlist-broken-picture) | A picture that stopped working | ✓ | ✓ |
| | [wishlist-no-storage](#wishlist-no-storage) | Works in a browser that blocks storage | ✓ | ✓ |
| | [wishlist-owner-login](#wishlist-owner-login) | Logging in as the owner | ✓ | ✓ |
| | [wishlist-owner-add](#wishlist-owner-add) | Adding things | ✓ | ✓ |
| | [wishlist-owner-edit](#wishlist-owner-edit) | Editing, moving and deleting | ✓ | ✓ |
| | [wishlist-code-changed](#wishlist-code-changed) | Changing the owner code doesn't give away what's been bought | ✓ | ✓ |
| | [wishlist-clear-mark](#wishlist-clear-mark) | Clearing a mark nobody can undo | ✓ | ✓ |
| | [wishlist-keyboard](#wishlist-keyboard) | The bought box works without a mouse | | ✓ |
| | [wishlist-focus](#wishlist-focus) | You can see what you've tabbed to | | ✓ |
| | [wishlist-localapi](#wishlist-localapi) | The switch for a local server only works in dev | | ✓ |
| | [wishlist-christmas](#wishlist-christmas) | The Christmas version | ✓ | ✓ |

## Test data

Nothing here touches anything real.

- **The site:** a production build, served as plain files the way GitHub Pages does it
  (`python3 -m http.server -d dist`). `vite preview` answers missing pages with the home page, so it
  hides problems. Cases that say "live" only look at the real site and don't change anything.
- **Wishlist:** always a pretend server, and the real one is blocked in the VM, so a test can never mark
  something as bought.
- **Live badges:** pretend answers from Twitch and YouTube. The YouTube one needs a build with any text in
  `VITE_YOUTUBE_API_KEY`.
- **Dates:** the browser's clock is set to the date in the case.

---

## Every page

### pages-load
**Steps:** open every page on the site, including the ones nothing links to.

**Expected:** no errors in the console, no missing files or broken pictures, and nothing scrolls sideways.

### pages-match
**Steps:** open the main pages and a few project pages in each browser and compare them.

**Expected:** same layout, fonts and colours, with nothing blank, cut off or overlapping.

### link-previews
**Steps:** look at each page's title, description and preview picture.

**Expected:** they're all there and match the page. The 404 and autoyoutube pages can go without, since nobody searches for or shares them.

### outside-links
**Steps:** open every link that leaves the site.

**Expected:** each one opens. LinkedIn, X and Instagram turn scripts away, so open those by hand before calling them broken. Links to part of a readme land on a heading that's really there.

### small-phone
**Steps:** open every page on a phone that's 320px wide.

**Expected:** everything fits, with nothing cut off or scrolling sideways.

### tablet
**Steps:** open every page at 768px and 1024px wide, like an iPad held upright and sideways.

**Expected:** everything fits, with no text cut off and nothing scrolling sideways.

### tables-on-phone
**Steps:** open the Overwatch Bot, Spotify Overlay and Beat Marker pages on a phone and find the tables.

**Expected:** every column can be read without swiping sideways.

### zoom-200
**Steps:** zoom to 200% and look through the main pages and a few project pages.

**Expected:** nothing overlaps, gets cut off or scrolls sideways.

### light-mode-visitor
**Steps:** set the computer to light mode and open a few pages.

**Expected:** the site is dark with the same colours as usual, and all the text is readable.

### fonts-blocked
**Steps:** block the site's font files and open a few pages.

**Expected:** the text shows straight away in a normal font, and the layout holds together.

### fonts-in-time
**Steps:** open both main pages, Ranked Stats and the "lost" page in a browser that hasn't been to the site before. Then open the portfolio with its font held back for 0.15 seconds.

**Expected:** they're in the right font straight away and nothing moves once it's on the screen, because a card that moves while you're clicking it might not open. Nothing gets loaded from Google Fonts, and the file with the accents in only loads if a page has some.

### steady-loading
**Steps:** open the pages with big screenshots (Ranked Stats, Drag Trainer, hand tracking and Calorie Tracker v2) on slow internet and scroll down them.

**Expected:** the text doesn't move when a picture turns up, so Chrome's layout shift score stays under 0.05. It can move a little if the font turns up late.

### links-in-text
**Steps:** find the links in the middle of text on the Chat+ page and in its privacy policy, in every theme.

**Expected:** they're underlined, since the colour alone is easy to miss.

### accessibility-scan
**Steps:** run axe on every page in the normal and Christmas themes, and on everything visitors and the owner see on the wishlist.

**Expected:** nothing, apart from the MOD badge and Super Chat amount in the drawing of the Chat+ window. Those are Twitch's and YouTube's own colours.

### windows-edge
**Steps:** open every page in Edge on Windows, in a normal window and then as narrow as a phone. Scroll down one and press F5.

**Expected:** no errors or missing pictures, the right font, the same gap down both sides, and nothing scrolls sideways even with Windows' wide scrollbar. F5 keeps your place.

### discord-file
**Steps:** open /.well-known/discord on the live site after a deploy.

**Expected:** one line starting with `dh=`. Hidden folders get left out of the deploy unless `include-hidden-files` is on, and nothing else would show that it's gone.

## Getting around

### home-redirect
**Steps:** open the site with no path, and again with `?theme=easter#top` on the end.

**Expected:** the portfolio opens, and what was on the end is kept.

### cards-open
**Steps:** click every card on the portfolio and urmamge pages.

**Expected:** projects and listing pages open with the right heading. Other people's sites and my other sites open in a new tab.

### back-link-direct
**Steps:** open every project page, a policy and a listing page straight from a link, then keep pressing the back link.

**Expected:** a policy goes to its app, a project to its listing page (apps, bots or plugins), and a listing page to the portfolio. It never goes round in circles.

### back-link-remembers
**Steps:** go portfolio, Bots, Overwatch Bot, then press the back link twice.

**Expected:** each back link names the page you came from, and you end up on the portfolio instead of going round in circles.

### back-forward-refresh
**Steps:** click through three pages, go back twice, forward once, then refresh. Scroll down the portfolio and refresh that a few times, then do the same on a long wishlist, once as a visitor and once just after logging in, and at the bottom of Overwatch Bot's page, where the changelog loads late. Last, visit the portfolio twice with Apps in between, scroll to a different place each time, and go back through both.

**Expected:** the right page shows each time. Refreshing and going back keep your place on the page, and each visit to the portfolio keeps its own.

### chatplus-streammanager-links
**Steps:** press the Stream Manager button on the Chat+ page, then the Chat+ button on that page.

**Expected:** each button opens the other page.

### missing-page
**Steps:** open a made-up address on the live site, including one a few folders deep.

**Expected:** it answers 404 and shows the "lost" page with its styling, and every link on it works.

### died-screen
**Steps:** open /youdiedmc/ and press each respawn button.

**Expected:** each one opens the page it names.

## Themes

### theme-by-date
**Steps:** open the site on the first and last day of each season, and the day after. Christmas is 1 December to 5 January, Valentine's is 7 to 14 February, Easter is Palm Sunday to Easter Monday, and Halloween is all of October.

**Expected:** the right theme each time, normal on the days in between, and the footer says "auto".

### theme-time-zone
**Steps:** open the site at the same moment from New Zealand, where it's 1 December, and Los Angeles, where it's still 30 November.

**Expected:** New Zealand gets Christmas and Los Angeles gets the normal theme.

### theme-pick
**Steps:** pick Halloween in the footer, open another page, then open the site in a new tab. Go back to the first tab and pick "auto, by date".

**Expected:** Halloween stays for every page in that tab but not the new one, and auto goes back to the one for the date.

### theme-in-link
**Steps:** open a page with `?theme=easter`, then another page. Then try `?theme=rubbish`, `?theme=auto` and rubbish again.

**Expected:** Easter stays for the visit and auto clears it. Rubbish is ignored, so it doesn't change the theme either time.

### theme-no-flash
**Steps:** stop the site's scripts from loading and open a page in each theme.

**Expected:** the background is already the theme's colour.

### theme-no-storage
**Steps:** block storage, open a page and pick a theme.

**Expected:** the page works and the theme changes, until the next page.

### reduced-motion
**Steps:** open a page in the Christmas theme with reduced motion on, then turn it off with the page still open.

**Expected:** no snow at first, then it starts without a refresh.

## Main pages

### contact-buttons
**Steps:** check the email buttons, the Discord button and the contact link in the footer.

**Expected:** they all go to contact@matthewhearst.com or my Discord profile.

### live-badge-twitch
**Steps:** open urmamge with Twitch saying live, then offline, then not answering.

**Expected:** a "live" badge only in the first one, and nothing broken in the others.

### live-badge-youtube
**Steps:** open urmamge with YouTube saying live, then offline, then out of quota.

**Expected:** a "live" badge only in the first one, and nothing broken in the others.

## Project pages

### downloads-work
**Steps:** follow every download button on the site.

**Expected:** each one gets the file it names, at a sensible size.

### download-in-browser
**Steps:** press the Windows download on the Click Speed Test page.

**Expected:** `CPS-Tester.exe` downloads, and it's a real Windows program.

### release-files-match
**Steps:** compare the file names on the Chat+ and Stream Manager pages with the latest release on GitHub.

**Expected:** the installer, AppImage and .deb for each app are all there under those names.

### changelog-loads
**Steps:** open the Overwatch Bot page.

**Expected:** the versions show up, newest first.

### changelog-fails
**Steps:** open the Overwatch Bot page with GitHub blocked, then with it never answering.

**Expected:** it says it couldn't load the changelog and links to it on GitHub. The rest of the page works either way.

### repos-list
**Steps:** compare the Repos page with my public repos on GitHub.

**Expected:** every one is there in order of last update, apart from forks, archived ones and the ones in `hiddenRepos`. Repos that are projects use the project's name and link to its page.

### legal-pages
**Steps:** open the Chat+ and Overwatch Bot privacy policies and terms.

**Expected:** each one opens with its date, and its back link goes to its app. Discord, Google and Twitch have these addresses on file, so they can't move.

### autoyoutube-pages
**Steps:** open /autoyoutube/ and follow the privacy policy link.

**Expected:** both open. Google has these addresses on file too.

### commands-copy
**Steps:** copy each command on the Doc to Audio, Beat Marker and Click Speed Test pages.

**Expected:** you can see all of it without scrolling, it doesn't split after a dash, and it pastes exactly right.

## Keyboard

### keyboard-tab
**Steps:** press Tab all the way through the portfolio, Stream Manager, repos, "lost" and death screen pages, then try the other themes.

**Expected:** every link and button gets a turn, in order, and it's obvious which one you're on.

### theme-menu-keyboard
**Steps:** open it with Enter, move with the arrows, then press Esc.

**Expected:** the menu opens and moves, then Esc closes it and puts you back on the button.

## Connection

### slow-internet
**Steps:** open the live portfolio and Stream Manager pages on slow 3G.

**Expected:** the text shows within about 10 seconds, and the screen isn't white while you wait.

### offline-halfway
**Steps:** open a page, go offline, click a card, then go back online and try again.

**Expected:** the browser says you're offline, and the site works again afterwards with the picked theme still there.

### page-size
**Steps:** add up everything each live page downloads the first time.

**Expected:** under about 1.5 MB each.

## Wishlist

### wishlist-loads
**Steps:** open the wishlist.

**Expected:** everything on the list shows, with anything already bought at the end. Things with a shop page open it in a new tab, and things without one aren't links.

### wishlist-empty
**Steps:** open it with nothing on the list.

**Expected:** "Nothing on the list yet."

### wishlist-mark-bought
**Steps:** press Mark as bought, cancel, press it again and confirm. Refresh, then press Undo.

**Expected:** cancelling does nothing. Confirming says thank you and moves it to the end. It's still marked after a refresh, and Undo puts it back.

### wishlist-double-click
**Steps:** double-click "Yes, I've bought it" with a slow server.

**Expected:** it only gets sent once.

### wishlist-already-taken
**Steps:** open the list, have someone else mark the same thing, then try to mark it.

**Expected:** it says why it didn't work, the button can't be pressed again, and the list updates to show it's taken.

### wishlist-server-down
**Steps:** open it with the server down and press Try again, then bring the server back and press it again.

**Expected:** "Couldn't reach the wishlist. Check your connection and try again." both times, then the list loads.

### wishlist-no-answer
**Steps:** open it with a server that takes the request and never replies, then with one that takes 17 seconds.

**Expected:** after 15 seconds it says it couldn't reach the wishlist. If the list turns up late, it still gets shown, even if you've pressed Try again.

### wishlist-buy-offline
**Steps:** open the list, go offline, confirm, go back online and confirm again.

**Expected:** it says it couldn't reach the wishlist and lets you try again, and the second go works.

### wishlist-lost-reply
**Steps:** mark something, but cut the connection after the server has saved it and before the answer gets back. Then try again.

**Expected:** it says it's already marked and it was probably you, not that someone else bought it.

### wishlist-odd-names
**Steps:** put a very long name, a long word with no spaces, emoji, accents, `<script>alert(1)</script>` and a tall, thin picture on the list.

**Expected:** the names all show as plain text and fit on the card, with the accents in the same font as the rest, and the picture's box is still square.

### wishlist-broken-picture
**Steps:** have an item whose picture doesn't exist any more.

**Expected:** a gift icon shows instead.

### wishlist-no-storage
**Steps:** block storage, mark something as bought and undo it.

**Expected:** both work for as long as the page is open.

### wishlist-owner-login
**Steps:** go to #owner, cancel, and press Show it anyway. Go there again, try a wrong code, then too many wrong codes, then the right one. Refresh, then log out, cancelling the first time.

**Expected:** the list stays hidden until you've logged in or asked for it, because it says what's been bought. "That code isn't right." for the wrong one, and it says to wait 15 minutes after too many. The right one shows the owner view with no hint of what's been bought, and says that's only in this browser. It's still there after a refresh. Logging out warns that you'll see what's been bought, then goes back to the normal list.

### wishlist-owner-add
**Steps:** add one from a link, one from a shop that blocks it, and one without a link. Try saving without a name, and double-click Add to list.

**Expected:** details get filled in from the link, or it says to fill them in. It won't save without a name, and a double-click only adds one.

### wishlist-owner-edit
**Steps:** change a price, move something up, then delete something, cancelling the first time.

**Expected:** the changes stick, and cancelling the delete keeps it.

### wishlist-code-changed
**Steps:** log in as the owner, change the owner code on the server and refresh. Refresh again, then log in with the new code.

**Expected:** it says to log in again and shows none of the list, because that would say what's been bought. The new code brings back the owner view.

### wishlist-clear-mark
**Steps:** mark something as bought as a visitor. As the owner, open Edit and press Clear bought mark on that, cancelling the first time, then on something that isn't marked. As someone else, mark the first one, then press Undo as the first visitor.

**Expected:** it says "Cleared, if there was one." for both, and visitors can mark it again. The first visitor can't undo the other person's mark, and it stops saying they marked it.

### wishlist-keyboard
**Steps:** open it with Enter, Tab around, then press Esc.

**Expected:** Tab stays inside the box, and Esc closes it and puts you back on the same button.

### wishlist-focus
**Steps:** press Tab all the way through the normal and Christmas versions.

**Expected:** there's always a clear outline, and tabbing to a picture puts it round the whole card.

### wishlist-localapi
**Steps:** open a production build with `?localapi` on the end.

**Expected:** it still asks the real server, not the visitor's own computer.

### wishlist-christmas
**Steps:** open the Christmas version and mark something as bought.

**Expected:** same list in the Christmas colours, and the thank you message is easy to read in both versions. Neither one shows up in search engines.
