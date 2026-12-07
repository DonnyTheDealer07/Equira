# EQUIRA

Every Horse Has a Story. EQUIRA is a React and Express encyclopedia of horses and ponies with breed profiles, photography and interactive learning guides.

## Stack and structure

| Path | Responsibility |
| --- | --- |
| `client/` | React 19 SPA with React Router 7, Vite 8, JavaScript and JSX, plain CSS, GSAP, Lucide and Fontsource. The `src/pages/` directory holds views and `public/` holds bundled photographs and public assets. |
| `server/` | Native Node.js ES modules and Express 5, with Mongoose 9 for MongoDB, Zod for validation, Helmet, CORS and rate limiting. |
| `shared/` | JavaScript catalog and utilities, curated JSON data, research and photograph metadata. |
| `scripts/` | Local preflight, automated tests, and catalog and photograph audit tools. |
| `docs/` | Architecture guide, Moss & Moonlight design system, and phase verification reports. |

The root npm workspace owns the single lockfile. The API is read-only over HTTP and has no login or upload endpoint. Database maintenance commands run locally with separate operator credentials.

Start a new route with a PascalCase JSX file in `client/src/pages/` and register it in `client/src/App.jsx`. Keep feature components under `client/src/components/` and shared UI under `components/ui/`. Hooks under `src/hooks/` coordinate React state and catalog loading, while `src/services/catalogApi.js` handles requests independently of React. Use camelCase names for JavaScript hooks and utilities. Place styles with the matching component or page group under `src/styles/` and load them through `styles/main.css`. The API keeps route registration, validation, queries, model schemas and operator scripts in separate directories. [Architecture guide](docs/ARCHITECTURE.md)

## Run locally

Use Node.js 24 LTS and npm.

```powershell
npm ci
npm run dev
```

- Frontend at [http://localhost:5173](http://localhost:5173)
- API health at [http://localhost:3001/api/health](http://localhost:3001/api/health)

Use `npm install` when intentionally updating dependencies. If a Windows development session is holding a native dependency open, stop that session before running `npm ci`.

The startup check verifies that both ports are free. Express and the Vite proxy read `PORT` from the shell environment or the root `.env`. Set `EQUIRA_FRONTEND_PORT` to run Vite on a different port while an existing session uses 5173. Press Ctrl+C in the development terminal to stop both processes.

On Windows, an earlier EQUIRA session can keep a port or a native dependency open. If a terminal reports `Cannot find package 'tsx'` while watching `src/index.ts`, that session predates the JavaScript migration. Use `Get-NetTCPConnection -State Listen -LocalPort 3001,5173 -ErrorAction SilentlyContinue` to identify listeners. Press Ctrl+C in the terminal running the confirmed old EQUIRA job, answer Y if npm prompts, and check the ports again before running `npm ci` and `npm run dev`.

When `MONGODB_URI` is blank, development mode serves the bundled catalog through Express and the footer identifies the local preview. With MongoDB configured, a database outage returns HTTP 503 with `mode: unavailable`. The development processes stay up while the API retries the initial connection. If those attempts are exhausted, restore Atlas access and restart development.

If you want separate terminals, run `npm run dev -w @equira/server` for the API and `npm run dev -w @equira/client` for Vite.

### Bundled catalog preview

Run `npm run start:preview` from the workspace root to launch the read-only preview API. It explicitly selects development and an empty database URI for that process, including when a local `.env` or inherited environment supplies Atlas settings. The API uses the configured `PORT` or defaults to 3001. Check `/api/health` for `mode: preview`. To open the browser app, run `npm run dev -w @equira/client` in another terminal. When using a custom `PORT`, set it in both terminals so the Vite proxy reaches the preview API. Production uses `npm start` with `NODE_ENV=production` and its required database and origin settings.

```powershell
npm run check
npm run lint
npm test
npm run build
```

`npm run check` and `npm run lint` run ESLint for the application and scripts. `npm test` runs that check followed by the Node test suite. `npm run build` checks the API modules with Node and builds the frontend to `client/dist/`. Run `npm start` to start the native API entry point at `server/src/index.js`. Serve `client/dist/` with an SPA fallback on a static host. Use an API proxy for the default `/api` URL or set `VITE_API_URL` to the deployed API before building.

Use the existing tokens, shared form and button styles, and the photo and status components when extending the interface. [Design system](docs/DESIGN_SYSTEM.md) · [Phase 3 report](docs/PHASE_03_REPORT.md)

## Environment configuration

The environment files are optional for local preview. Copy the examples only when you need local settings and keep any existing configuration.

```powershell
if (!(Test-Path .env)) { Copy-Item .env.example .env }
if (!(Test-Path client/.env)) { Copy-Item client/.env.example client/.env }
```

| Variable | Where it belongs | Requirement and default |
| --- | --- | --- |
| `NODE_ENV` | Server | Defaults to `development`. Use `production` on the API host. |
| `MONGODB_URI` | Server | Required in production and for Atlas operations. Blank selects preview in development. Keep this private. |
| `CLIENT_ORIGIN` | Server | Required in production. Provide a comma-separated list of exact HTTP(S) origins. Development defaults to `http://localhost:5173`. |
| `PORT` | Server | Defaults to `3001`. The local Vite proxy follows this setting. |
| `EQUIRA_FRONTEND_PORT` | Development tooling | Defaults to `5173`. It must differ from `PORT`. |
| `TRUST_PROXY` | Server | Defaults to `0`. Set the trusted number of proxy hops to match your host. Render’s blueprint uses `1`. |
| `VITE_API_URL` | Client | Public. Defaults to `/api`. Use a root-relative path or an HTTP(S) API URL including the `/api` base path. |
| `VITE_SITE_URL` | Client | Public. An HTTP(S) site origin for canonical metadata and sitemap generation. Leave blank when no public origin is set. |

Shell and hosting variables override local files. The server reads the root `.env`. The client reads `client/.env`, `client/.env.local`, `client/.env.<mode>`, and `client/.env.<mode>.local` in that order. It accepts the two existing public settings in root `.env` as a fallback. Values are read literally. Only the two documented `VITE_*` variables are exposed to browser code. The catalog uses bundled images and public delivery URLs. The app requires no Cloudinary credentials. Keep legacy credentials private if another tool still uses them.

## Browser verification

For browser checks, keep `npm run dev` running in another terminal. The test script uses Brave when it finds a standard Windows installation. Set `EQUIRA_BROWSER` to the path to Brave or another Chromium browser when needed. Set `EQUIRA_TEST_URL` if testing an alternate frontend port.

```powershell
npm run test:browser
npm run test:browser -- --all-breeds
npm run test:navigation
```

The navigation suite also runs on Playwright Firefox and WebKit. [Navigation guide](docs/NAVIGATION.md)

<details>
<summary>Previous development audit and verification</summary>

Windows can allow a wildcard bind while a listener owns a specific IPv4 or IPv6 address. The root startup check probes the relevant API binds and the frontend’s localhost address before launching the workspaces. Express reports listener failures without starting database work. The Vite proxy points to the same API port, including when `PORT` is set in PowerShell.

Malformed URL escapes now receive HTTP 400. Database connection failures produce a structured HTTP 503, with bounded startup retries and a visible connection notice. Public breed reads supply defaults for older documents with missing lists. The browser handles stale comparison selections, facts from the selected category, fragments on asynchronously rendered pages, keyboard focus on Escape, changes to reduced-motion settings, and failure of either bundled image rendition.

Verified with Node.js 24.18.0 and npm 11.16.0 on Windows. Root `npm ci` and `npm install` succeeded. `npm audit` found zero vulnerabilities. The 15 automated tests, TypeScript checks and production build passed. No dependency versions were bumped. The project approved the pinned esbuild 0.28.2 installer. Vite 8.3.8 uses Rolldown 1.2.19 in this lockfile.

The frontend, API health and all 14 live API routes returned HTTP 200 with Atlas available. The browser sweep rendered all 207 profiles and all 207 directory cards, and the standard browser run recorded zero application console errors or warnings. Ctrl+C released both development ports. Windows npm printed its batch-interruption prompt and returned exit 1 on interruption. A restart with `PORT=3002` also returned HTTP 200 directly and via Vite. The Atlas dry run found zero pending changes. Index checks verified the unique keys on all six collections. The breed-slug lookup and first directory page examined one and twelve documents respectively.

The standard image audit passed and Brave decoded all 370 image assets and renditions. The strict supporting-link check returned exit 1 for three Pexels links that returned HTTP 403. [Image audit](IMAGE-AUDIT.md)

### Files changed

- Startup and configuration — `package.json`, `package-lock.json`, `scripts/check-dev-ports.mjs`, `client/vite.config.ts`, and `client/tsconfig.json`.
- API — `server/src/index.ts`, `server/src/app.ts`, `server/src/config/database.ts`, and `server/src/services/catalog.ts`.
- Client utilities — `client/src/lib/api.ts`, `client/src/lib/fragment.ts`, and `client/src/lib/motion.ts`.
- Client views — `client/src/components/Common.tsx`, `client/src/components/Layout.tsx`, `client/src/pages/About.tsx`, `client/src/pages/Article.tsx`, `client/src/pages/Breed.tsx`, `client/src/pages/Breeds.tsx`, `client/src/pages/Compare.tsx`, and `client/src/pages/Facts.tsx`.
- Shared and QA — `shared/measurements.js`, `shared/photos.js`, `scripts/api.test.mjs`, `scripts/measurements.test.mjs`, `scripts/browser-check.mjs`, and `scripts/audit-all-images.mjs`.
- Documentation — `README.md` and the refreshed `IMAGE-AUDIT.md`.

</details>

## Catalog and photographs

The catalog contains 207 profiles, including all 51 names in the initial brief. It includes national breed records, historical populations and the free-roaming Mustang population. The current review added 118 individually cited notes across 97 profiles and structured reporting from 200 national sources. Some sources describe related populations with different studbooks or classifications. EQUIRA keeps these distinctions visible where the source records support them.

Breed records link to the underlying references. National data comes from FAO DAD-IS and its national contributors, using standardized fields and original editorial summaries. Reported male and female measurements are shown separately where available. Height filters use documented ranges or round reported withers heights to the nearest inch. An individual height written as `14.2 hh` means 14 hands and 2 inches. The API uses decimal hands, so the same input is `height=14.5`. A range midpoint is never presented as an observed mean. [FAO DAD-IS](https://www.fao.org/dad-is/), [FAO statistical database terms](https://www.fao.org/contact-us/terms/db-terms-of-use/).

The original 30 bundled photographs are preserved. The breed catalog also uses licensed photographs served directly by Wikimedia Commons. The About page and individual galleries show creator, original file, licence and display notes. Bundled Creative Commons ShareAlike photographs retain their stated licences. Profiles that lack a verified photograph display a labelled placeholder. For care decisions about an individual horse, consult a qualified equine professional. [Photo coverage](PHOTO-COVERAGE.md)

## MongoDB Atlas

1. Create an Atlas database and a database user for EQUIRA. Allow access from your workstation for seeding and from your API host for production. The seeding user needs write and index privileges. The published API can use a read-only account after the catalog and indexes exist. [MongoDB Node.js quickstart](https://www.mongodb.com/docs/drivers/node/current/get-started/).
2. For a fresh setup, create the root `.env` from `.env.example` if the file is absent. Set `MONGODB_URI` to the Atlas driver URI and include the database name. Percent-encode special characters in URI credentials where required.
3. Run `npm run seed` from the root for a new database. It upserts the catalog by stable IDs and preserves existing image associations. Use `npm run media:import` on an existing catalog to sync approved external images without rewriting educational content.
4. Restart development and open `/api/health`. A connected API reports `mode: mongodb`.

## Public API

The Breed Library supports shareable queries, repeatable facets, height ranges, grid and list views, and a three-breed comparison tray. The optional card and suggestion projections use the existing endpoint. [Breed Library](docs/BREED_DIRECTORY.md) · [Search and filter contract](docs/BREED_SEARCH_AND_FILTERS.md)

All endpoints accept GET and are under `/api`. Successful responses contain `data` and `mode` (`preview` or `mongodb`). Errors contain an `error.message` string, except the health endpoint returns `data.status` and `mode: unavailable` when its status is 503.

| Endpoint | Purpose |
| --- | --- |
| `/health`, `/home` | Catalog readiness and homepage content |
| `/breeds`, `/breeds/:slug` | Paginated directory and individual profiles |
| `/breeds/facets`, `/breeds/options`, `/breeds/lookup` | Directory filters, comparison choices and comparison by slug |
| `/facts`, `/facts/random` | Fact listing and random selection |
| `/articles`, `/articles/:slug` | Learning article listing and detail |
| `/history`, `/coat-colours`, `/media` | Timeline, coat guide and photograph credits |

The directory accepts `q`, `origin`, `type`, `coat`, `height`, `sort`, `page` and `limit`. The comparison lookup accepts up to three comma-separated slugs. The shared catalog lives in `shared/data/`.

## Breed research and audits

Profiles keep national population reporting scoped to the reporting country and year. Source-specific measurement records preserve the published unit, measurement type, sex and available methodology. The breed profile and comparison view use the same formatting. The height filter accepts hands and inches in the directory. The API retains decimal hands for compatibility, so a directory selection of 14.2 hh sends `height=14.5`. Standalone registry limits and model inputs appear on profiles with their own labels.

The content sync updates Atlas by stable slug and photo identity. A dry run writes field-level drift to `.media-work/content-sync-plan.json`. Applying an update validates the catalog, exports restorable copies of affected documents to `.media-work/content-sync-backup-*.json` and checks that each field still matches the value read before writing. Existing reviewed sources, additional image associations and database-only records are preserved. `--check` exits unsuccessfully if the catalog still needs local changes applied.

```powershell
npm run content:sync -- --dry-run
npm run content:sync -- --apply
npm run content:sync -- --check
```

Individual research findings and standards live in `shared/data/profile-research.js`. National morphology observations are assembled from `shared/data/national-measurements.json` and their corresponding national records. To refresh them, run `node scripts/fetch-breed-records.mjs --refresh`, review the downloaded source values and exclusions, then run `node scripts/build-national-measurements.mjs YYYY-MM-DD` with the review date.

```powershell
npm run audit:images
node scripts/audit-commons-credits.mjs
node scripts/check-image-decode.mjs --renditions --refresh
node scripts/audit-content.mjs --links
npm run test:browser -- --all-breeds
```

The image auditor checks local and external files, credits and supporting links. Its JSON report records each image’s usage under `.media-work/image-audit.json`. The default check fails for unavailable image files, invalid metadata, or missing supporting pages with HTTP 404 or 410. It reports access-denied supporting pages as warnings. Run `npm run audit:images -- --strict-links` to make unverified supporting links fail the check as well. The content audit tracks claim-level coverage, unresolved fields and prior runs under `.media-work/content-audit.json`. [Content audit](CONTENT-AUDIT.md) · [Image audit](IMAGE-AUDIT.md) · [Research sources](RESEARCH-SOURCES.md)

## External photographs

Phase 6 adds a verified media manifest for both bundled preview and Atlas-backed reads. Check active photographs with `npm run media:audit`, `npm run media:decode` and `npm run media:coverage`. The guides include evidence paths and commands that keep experimental audit output separate from previous phase records. [Media architecture](docs/MEDIA_ARCHITECTURE.md) · [Photography guidelines](docs/PHOTOGRAPHY_GUIDELINES.md) · [Image coverage](docs/IMAGE_COVERAGE.md)

The approved references in `shared/data/photo-additions.json` store the direct HTTPS image URL, original source page, creator, licence and evidence for the breed identification. Verified host thumbnails are included where available. The browser loads these directly and shows the existing labelled fallback if it cannot fetch or decode an image. Wikimedia allows direct embedding and cautions that a file can be renamed, removed or temporarily throttled. [Wikimedia Commons reuse guidance](https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia/technical#Hotlinking).

```powershell
npm run media:verify
npm run media:import
node scripts/check-image-decode.mjs
```

To research candidates, run `npm run media:research`. Review each candidate for the actual horse depicted, exact reuse terms and creator credit. Create an approval JSON array with `slug`, `file` from the candidate list, and `alt` for each approved match. Run `node scripts/verify-external-photos.mjs --approved <approval-file>` to verify the direct URLs and update the manifest. The verification script uses HTTP headers and stores its progress in the ignored `.media-work` directory. The optional Brave audit confirms the images decode. The import writes metadata and image associations to Atlas by stable source identity. It makes no copies of external image files.

## Deploy to Render and Vercel

**Render API.** Connect the repository with the project root as the service root. Use the included `render.yaml` or set `npm ci --include=dev && npm run build -w @equira/server` as the build command and `npm start` as the start command. The build checks the native JavaScript modules and the start command runs the API source directly. Set `NODE_ENV=production`, `MONGODB_URI`, and `CLIENT_ORIGIN` to the exact Vercel origin or a comma-separated list of approved origins. Let Render supply `PORT`. The blueprint uses one trusted proxy hop. Confirm that setting if your reverse-proxy topology differs. Set the health path to `/api/health` and seed Atlas from your workstation. [Render Express guide](https://render.com/docs/deploy-node-express-app).

**Vercel client.** Connect the same repository, choose `client` as the project root, select the Vite framework, keep the monorepo’s outside-root source access enabled and use output directory `dist`. Configure `VITE_API_URL` with the published API base, including `/api`, and `VITE_SITE_URL` with the public site origin. The latter enables canonical URLs, Open Graph URLs and a generated sitemap linked from robots.txt. The SPA rewrite in `client/vercel.json` supports direct navigation to client routes. [Vercel monorepo guide](https://vercel.com/docs/monorepos).

Only public values belong in `VITE_*` variables. Keep Atlas credentials server-side.

## Known limitations

Atlas reads require a valid database user and a network allowlist that includes the API host or developer workstation. An API deployment needs its own read-only database user. Keep higher-privilege credentials for operator commands separate from the public API. Account owners can follow the Phase 1 instructions to rotate previously shared credentials and verify the legacy Cloudinary key. [Phase 1 report](docs/PHASE_01_REPORT.md) · [Phase 4 report](docs/PHASE_04_REPORT.md)

Photograph placeholders and access-denied supporting links remain documented in [Photo coverage](PHOTO-COVERAGE.md) and the [Image audit](IMAGE-AUDIT.md).
