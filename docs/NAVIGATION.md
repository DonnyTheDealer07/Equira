# EQUIRA navigation

## Application shell

`Layout.jsx` renders the skip link, sticky `Navbar`, one main landmark and `Footer`. The route loading boundary is inside main so those landmarks and controls continue to work as lazy pages load. New pathname navigation focuses main and moves to the top. The browser handles scroll restoration on back and forward. Query-only navigation keeps the current scroll position. Pages with asynchronous fragment targets call `useFragmentScroll` after the corresponding content mounts. Document scroll padding clears the sticky masthead and its safe area.

The header and footer use the same 78rem wrapper and fluid gutters as standard content. Comparison keeps its 90rem wrapper and scrollable table. Editorial prose keeps the 72ch measure.

## Links and active states

`components/layout/navigation.js` defines Home, Breeds, Learn, Compare, and About, the two Learn groups, and the footer link groups. `App.jsx` remains the route registry. The Breeds item stays active on breed profiles. Learn stays active on Anatomy, Behaviour, Coat Colours, Horse Care, History, and Horse Facts. The individual education link uses the current-page state. Home matches the homepage exactly.

The footer contains Explore, Learn, and EQUIRA link groups. Photography Credits opens the existing `/about#photography` section. A connection notice appears when the API is unavailable, and the bundled preview has a quiet metadata line.

To add a destination, register the page in `App.jsx`, then add the same path to `navigation.js`. For a learning page, add one entry with a short description to its group. The desktop, compact, and footer links will use that entry. Add public indexable routes to the sitemap inputs in `shared/index.js` and extend the browser route assertions when applicable. Check the active state, keyboard order, fragment offset and layout on both sides of 940px.

## Desktop and compact controls

Above 940px the header is 80px high and shows the centered navigation. Learn is a disclosure button with `aria-expanded` and `aria-controls`. Click, Enter or Space opens it. Tab moves through ordinary links. Escape returns focus to Learn. Clicking or tabbing outside the disclosure, selecting a route, and changing layout mode dismiss it.

At or below 940px the 64px header shows icon controls for Search and Menu. The mobile drawer fits the full available height and viewport safe areas. Its Learn disclosure opens in place. The drawer can scroll independently when the listed destinations exceed its height. The header and close control stay available within the drawer. The Search button inside the drawer switches to search. On compact layouts, the search dialog offers the reverse switch.

## Global search

Search opens with focus in the labelled input. The initial view includes three names from the existing catalog. After a 180ms debounce, a nonblank query uses the same `GET /api/breeds` matching rules as the directory for names, aliases, case and supported accents. The overlay shows up to five names and available origins and announces the total. The existing request service aborts superseded and dismissed requests. A failed request shows a retry action. A configured database outage follows the normal unavailable response until the service recovers. Bundled preview serves search from the same endpoint.

Use Tab or Shift+Tab to move through the dialog, or use Up and Down from the input and result links. Enter in the input or View all results opens `/breeds?q=...`. Enter on a result opens its existing breed profile. Submitting an empty query opens the directory. Escape or Close returns focus to Search. The compact search dialog can also return directly to the menu.

## Dialogs and motion

`Navbar` coordinates one active layer. `SiteDialog` uses the native modal top layer for the mobile navigation and global search. It keeps keyboard focus inside, locks document scrolling, and restores position and focus when dismissed. Route or breakpoint changes release the dialog immediately. The breakpoint handler moves focus to a visible header control if the original one disappears.

`animations/navigationMotion.js` loads GSAP separately and scopes a reversible timeline to the current overlay. The Learn and mobile transitions take about 240ms, and search takes 220ms. The timelines animate opacity and small translations, with brief staggers for navigation links. Closing reverses the current progress. Reduced motion keeps the same controls and uses immediate visibility changes. Cleanup reverts inline animation styles and releases the modal lock.

## Verification

```powershell
npm run test:navigation
npx --no-install playwright-core install firefox webkit
npm run test:navigation -- firefox
npm run test:navigation -- webkit
```

The navigation tests use the running frontend. Set `EQUIRA_TEST_URL` to an alternate origin and `EQUIRA_BROWSER` to a Chromium executable when needed. See the phase report for the route matrix, screenshot paths and accessibility evidence. [Phase 4 report](PHASE_04_REPORT.md)
