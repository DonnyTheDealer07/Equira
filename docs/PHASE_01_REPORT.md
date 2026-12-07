# EQUIRA Phase 1 Report

Security, Stability & Project Cleanup · 6 December 2026

## 1. Phase Status

**COMPLETE · 100% of the Phase 1 implementation and applicable local acceptance checks.** Git history could not be audited because this workspace has no Git metadata. Cloudinary administration and credential rotation require account access. Three Pexels supporting links still return HTTP 403.

## 2. Initial Project Audit

The workspace used Node.js 24.18.0 and npm 11.16.0. The frontend was a Vite 8 and React 19 SPA with React Router 7, TypeScript 5.9, Tailwind CSS 4, authored CSS, Fontsource, Lucide and GSAP. The backend used Express 5, Mongoose 9, Zod, CORS, Helmet and rate limiting. `shared/` contained JavaScript, TypeScript declarations, JSON, research and media metadata. The root contained one npm workspace lockfile, maintenance scripts, a Render configuration and audit reports. Vercel SPA routing was in `client/vercel.json`.

The initial bundled catalog and Atlas each held **207 breed records with the same 207 unique slugs**. The shared catalog contained 202 media records and 43 local image files including alternate renditions. The workspace also contained dated research and image audits, two QA screenshots and media research records and backups.

| Area | Existing pages and features |
| --- | --- |
| Discovery | Homepage, featured breed carousel, breed of the day, global search, filterable and paginated `/breeds`, and `/breeds/:slug` profiles with cited measurements and photo credits |
| Comparison | `/compare` with up to three breeds and shareable selections |
| Learning | `/anatomy`, `/care`, `/behaviour`, `/history`, `/coat-colours` and `/facts`, including interactive anatomy, coat selection and random facts |
| Site | `/about`, photography credits, missing-photo fallback, mobile navigation, reduced-motion behavior and the catch-all page |

The API registered 14 public GET routes under `/api` and six Mongoose models for breeds, facts, articles, coats, history events and media. Atlas supplied production catalog data. Bundled and externally hosted photographs used public URLs. Existing scripts imported approved media metadata and managed catalog data. No public authentication or upload endpoint, Multer installation or Cloudinary SDK was present.

The baseline production build, 15 automated tests and desktop/mobile browser checks passed. npm reported zero advisory matches. The audit found a broad Vite public environment prefix and workspace file scope, weak startup validation and implicit tooling dependencies. The local ignored `.env` contained working Atlas credentials and unused legacy Cloudinary settings. No dedicated lint script was configured.

## 3. Completed Work

| Task | Change and result |
| --- | --- |
| 1.1 Project audit | Inspected the workspace, manifests, installed dependency tree, route and model definitions, maintenance scripts, media working data, QA evidence and build outputs. Captured the test, browser, dependency and catalog baseline. |
| 1.2 Security | Restricted Vite to two named public values and limited development file serving to the client, shared code and dependencies. Validated origin syntax and credentials handling. Reviewed the public read-only API, query validation and MongoDB filters. Confirmed existing Helmet headers, rate limiting and CORS behavior. |
| 1.3 Environment | Separated examples, preserved the existing local file, adopted Node’s native env loading and added startup errors that identify the invalid setting without printing its value. |
| 1.4 Dependencies | Removed `dotenv`, declared client-side Node types and moved Tailwind build tooling into client dev dependencies. Synchronized the root lockfile and verified a clean install. |
| 1.5 Cleanup | Replaced generated output and stale Vite cache through normal install/build commands. Expanded ignore coverage. Fingerprints confirmed preservation of research, backups, credits, screenshots, photographs, styles, catalog and local configuration. |
| 1.6 Frontend | Verified the router, mobile and desktop behavior, all breed profiles, all directory cards, bundled image paths, missing-image fallback and the catalog recovery notice. |
| 1.7 Backend | Checked startup with Atlas and bundled preview. Added structured 503 handling for connection-loss errors that can occur during a request, and verified public API contracts with automated and live read-only requests. |
| 1.8 Development workflow | Kept `npm run dev` as the entry point for both services, matched preflight and proxy port rules, and replaced the standalone tsx watcher with Node’s watch mode using the existing tsx loader. Delegated maintenance commands to the workspace that owns their runtime tooling. |
| 1.9 Documentation | Expanded the README with environment precedence, setup, architecture, public endpoints, build commands and operational notes. |
| 1.10 Final verification | Rebuilt and ran tests, browser verification, read-only database checks, config and bundle checks, and a final preservation comparison. |

## 4. Security Report

- Vite now exposes only `VITE_API_URL` and `VITE_SITE_URL`. Public URLs reject embedded credentials. API base URLs reject query strings and fragments. Env values are read literally and the Vite dev server has an explicit file-serving scope.
- Server startup validates the MongoDB URI with the driver, validates CORS origins and numeric settings, and requires MongoDB and an origin allowlist in production. Startup errors identify the failed settings without echoing values. Runtime database outages retain the existing 503 response envelope.
- The public API uses validated scalar filters, fixed MongoDB field names, escaped search patterns, Helmet, an explicit CORS allowlist and a request budget. Maintenance writes remain local operator commands. A scan of 309 source and research files and the production frontend bundle found no copies of the checked credential values.
- The configured Atlas database password is active. The local Cloudinary API key and secret were present but their status is unverified. The Cloudinary cloud name identifies the environment. No credential exposure was established in the available workspace. If an earlier commit, archive, or shared copy included these settings, rotate the Atlas password and any active Cloudinary key/secret pair. Git history was unavailable for review.

### Manual rotation

1. In Atlas, open **Database & Network Access → Database Users**. Create a replacement user with the access each consumer needs. Use a read-only database user for the public API and keep write privileges with the operator account. Update `MONGODB_URI` in the server’s secret settings and the ignored local `.env`. Check `/api/health` for `mode: mongodb` and verify a breed read. Remove the old database user only after its consumers have switched. [MongoDB Atlas database users](https://www.mongodb.com/docs/atlas/security-add-mongodb-users/)
2. In Cloudinary, open **Settings → API Keys**. If another integration uses the old pair, generate a replacement, update that integration’s secret storage and verify it before disabling the old key. If no integration needs the legacy key, disable it after checking its consumers. EQUIRA does not require a replacement Cloudinary key. [Cloudinary key rotation](https://cloudinary.com/documentation/ts_how_to_rotate_api_keys_in_the_console)

## 5. Files Created

| Path | Purpose |
| --- | --- |
| `client/.env.example` | Documents the two public browser settings. |
| `docs/PHASE_01_REPORT.md` | Records the audit, changes, verification and handoff. |

## 6. Files Modified

| Path | Change |
| --- | --- |
| `.env.example` | Server-only settings and local preview default. |
| `.gitignore` | Ignore coverage, build caches, TypeScript metadata, temporary files and existing sensitive/generated paths while allowing examples. |
| `README.md` | Added stack, setup, environment, API and deployment workflow details. |
| `package.json` | Updated the root preflight and delegated operator scripts to the API workspace. |
| `package-lock.json` | Synchronized dependency removal, classification and Node type declaration. |
| `client/package.json` | Declared Node types and classified Tailwind tooling as development dependencies. |
| `client/vite.config.ts` | Narrowed public environment and file access, validated URL settings and retained development proxy and sitemap support. |
| `scripts/api.test.mjs` | Added regression coverage for missing or malformed startup settings and redacted errors. |
| `scripts/check-dev-ports.mjs` | Reads the configured API port before startup without injecting the full env file. |
| `server/package.json` | Removed `dotenv`, adopted Node watch mode and declared server-side operator scripts. |
| `server/src/app.ts` | Mapped more transient MongoDB connection errors to the existing 503 envelope. |
| `server/src/config/env.ts` | Uses native env loading, field validation and safe startup errors. |

## 7. Files Deleted

No source, research, data, photo, licensing, QA, documentation or backup files were deleted. The install removed the unused `node_modules/dotenv/` package and cleared the generated Vite caches under `client/node_modules/.vite/` and `client/node_modules/.vite-temp/`. The final dev checks recreated those ignored caches. A separate recursive cache purge was blocked by terminal policy. The build regenerated `client/dist/` and `server/dist/`. The initial 43 image files in `client/dist/` were byte-for-byte copies of their public originals, and the 13 API outputs corresponded to 13 TypeScript sources.

## 8. Dependency Changes

| Dependency | Previous → final | Reason |
| --- | --- | --- |
| `dotenv` | 17.4.2 → removed | Node already provides the required env loader. |
| `@types/node` | 24.19.2, declared by the API → same version, also declared by the client | The client Vite config imports Node APIs, and the client TypeScript config includes Node types. |
| `@tailwindcss/vite` and `tailwindcss` | 4.3.5 runtime declarations → 4.3.5 development declarations | The existing CSS build uses both packages. |

The lockfile audit count fell from **257 to 256**. No installed dependency versions were upgraded. npm reported **zero advisory matches** before and after the change. Multer and the Cloudinary SDK were absent from the dependency graph.

## 9. Final Project Structure

```text
equira/
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── render.yaml
├── README.md
├── CONTENT-AUDIT.md · IMAGE-AUDIT.md · PHOTO-COVERAGE.md · RESEARCH-SOURCES.md
├── client/
│   ├── .env.example · package.json · tsconfig.json · vercel.json · vite.config.ts
│   ├── public/images/{breeds,editorial}/
│   └── src/{components,lib,pages,styles}/
├── server/
│   └── src/{config,controllers,models,routes,scripts,services}/
├── shared/
│   ├── data/
│   └── catalog, measurement, photograph and research modules
├── scripts/
├── docs/PHASE_01_REPORT.md
├── .media-work/   (local research, audits and backup records)
└── .qa/           (local browser screenshots)
```

## 10. Testing Results

Commands were run on Windows with Node.js 24.18.0 and npm 11.16.0. PowerShell ran npm through `npm.cmd`.

| Command or check | Result | Evidence |
| --- | --- | --- |
| `node --version`, `npm --version`, `npm ls --depth=0`, `npm ls --all --json` | PASS | Verified the runtime and the installed dependency tree. A targeted `npm ls dotenv multer cloudinary --all --json` returned an empty match list. |
| `git status --short --branch` | NOT TESTED | The workspace has no Git repository. Git history and tracking status were unavailable. |
| `rg`, `Get-ChildItem`, `Get-Content`, and a Node scan of manifests, assets and source | PASS | Inventoried the workspace and identified application code, historical evidence and generated files without displaying credentials. |
| `npm run build` | PASS | The baseline and final server/client builds succeeded. An intermediate Zod coercion type error was fixed and the build rerun. |
| `npm run check` and `npm test` | PASS | TypeScript checks succeeded. Baseline 15 tests and final 16 tests passed. Tests cover validation, CORS, security headers, rate limiting, 503 responses, preview, photographs and measurements. |
| `npm run lint`, `npm run lint --if-present` | NOT TESTED | The direct invocation reported a missing script. The optional invocation skipped linting. |
| `npm install --package-lock-only --ignore-scripts --no-audit`, `npm ci`, `npm audit --json` | PASS | Lockfile synchronized, clean installation succeeded, and both audits returned zero vulnerabilities. |
| `node scripts/check-dev-ports.mjs` | PASS | Preflight passed with free ports. The automated suite also confirmed rejection of an occupied API port. |
| `npm run dev` and `npm run dev -w @equira/server` | PASS | Final root development starts Vite and the API with Atlas. Two intermediate combined launches started Vite alone with the former watcher. The standalone API worked and the replacement watcher resolved the combined failure. |
| `PORT=3003` with `npm run dev`, Ctrl+C and `Get-NetTCPConnection` | PASS | The API and Vite proxy both returned healthy Atlas responses on the alternate API port. All verification ports were released after shutdown. |
| `npm run test:browser` and `npm run test:browser -- --all-breeds` | PASS | Baseline desktop/mobile and the final full sweep passed. The final sweep rendered all 207 breed profiles and 207 directory cards, with zero application console errors, warnings or failed same-origin responses. It exercised external photograph loading, image fallback, credits, filters, comparison, navigation, learning guides and recovery from an API outage. An intermediate run timed out while the original API watcher was stalled. |
| Node GET smoke check | PASS | All 14 endpoints returned HTTP 200 with `mode: mongodb` directly and via Vite. The directory and media counts matched the shared catalog. |
| Node driver `find` and `listIndexes` | PASS | Baseline and final Atlas reads returned 207 matching breed slugs. A verification attempt used the wrong collection name for index lookup. Rerunning with the names from the Mongoose models confirmed unique keys on all six collections. |
| `NODE_ENV=production`, `PORT=3002`, `npm start` | PASS | Compiled API started and health returned HTTP 200 with `mode: mongodb`. |
| Node/tsx startup with an empty `MONGODB_URI` | PASS | The API entry point returned healthy bundled preview and 207 breed records. |
| `npm run content:sync -- --phase-one-invalid-flag`, `npm run media:import -- --only phase-one-verification-no-match` | PASS | Both wrappers forwarded their arguments and the tools exited 1 as expected before connecting or writing. Seed, sync apply and actual import were not run. |
| Node scan of source and production artifacts | PASS | No checked Atlas or Cloudinary credential values found in 309 source and research files or the compiled browser output. Values stayed out of command output. |
| Vite `resolveConfig` and a synthetic production build | PASS | Confirmed the dev file scope, the public key allowlist, rejection of an invalid API URL, omission of private sentinel values, and 217 sitemap URLs with the expected robots entry. |
| `git check-ignore` in a disposable repository | PASS | Verified nine private/generated paths were ignored and both examples and the catalog remained eligible for tracking. |
| PowerShell `Get-FileHash` | PASS | All 304 preservation fingerprints matched the baseline, including local configuration, catalog and source data, photos, style sources, audit reports and QA/research working files. |
| Node production asset comparison and `rg` whitespace scan | PASS | All 43 bundled WebP paths matched their source assets byte-for-byte, no environment file appeared in the build, and changed files had no trailing whitespace. |
| Node HTTPS HEAD and GET checks for three Pexels support URLs | FAIL | All three returned HTTP 403 for both methods, matching the historical audit. See `IMAGE-AUDIT.md`. |
| Complete external rendition and link re-audit | NOT TESTED | Inspected the existing 370-reference audit and ran the browser checks and targeted Pexels verification in this phase. |
| Cloudinary authenticated connectivity and key status | NOT TESTED | The application has no Cloudinary API integration. Legacy key status requires account access. |

## 11. Before and After Comparison

| Measure | Initial | Final |
| --- | --- | --- |
| Root build | Passed | Passed |
| Automated tests | 15 passed | 16 passed |
| npm audit | 0 advisory matches, 257 lockfile entries | 0 advisory matches, 256 lockfile entries |
| Bundled breeds | 207 records and 207 unique slugs | Same 207 records and slugs, with the original data fingerprint |
| Atlas breeds | 207 records with the bundled slugs | Same 207 records and slugs |
| Frontend | Ten static paths, dynamic breed profiles and catch-all, Moss & Moonlight styles | Same routes and styles, with all 207 profiles and library cards checked |
| Browser environment | Automatic `VITE_*` exposure and Vite workspace file scope | Two named public values and explicit development file scope |
| Production configuration | Generic errors for invalid fields and a missing database setting surfaced after listening | Field-specific, redacted configuration errors before listening |

## 12. Remaining Issues and Blockers

- Three Pexels supporting pages reproduce HTTP 403 from this workstation. The affected image files are bundled. Retain their credits and verify the supporting pages through an authorized browser or source contact.
- The checkout has no Git history. Review the original repository’s history for committed environment files or credential exposure if available. Follow the rotation steps in Section 4 if applicable.
- The catalog still has 45 breed profiles with a documented photo placeholder. This phase preserved the photograph inventory and its evidence.
- Node watch mode was chosen after the tsx watcher twice left the API port closed within the Windows combined launcher. Windows npm can still prompt for batch termination on Ctrl+C and report exit code 1 while releasing both ports.
- Production now requires explicit `CLIENT_ORIGIN` along with `MONGODB_URI`. The existing deployments must provide those settings. A custom client variable needs an explicit public allowlist entry before application code can use it.

## 13. Startup Instructions

From the workspace root with Node.js 24 LTS and npm:

```powershell
npm ci
if (!(Test-Path .env)) { Copy-Item .env.example .env }
if (!(Test-Path client/.env)) { Copy-Item client/.env.example client/.env }
npm run dev
```

The frontend is at `http://localhost:5173` and the API defaults to `http://localhost:3001/api`. Set `MONGODB_URI` to use Atlas or leave it blank for bundled preview. To run separately, use `npm run dev -w @equira/server` and `npm run dev -w @equira/client`.

```powershell
npm run check
npm test
npm run build
npm start
```

`npm start` serves the compiled API. Set `NODE_ENV=production`, `MONGODB_URI`, the exact `CLIENT_ORIGIN` allowlist and the correct proxy-hop setting in the server environment. Serve `client/dist/` from the static host with an SPA fallback. Set `VITE_API_URL` before building when the API is hosted on a separate origin.

## 14. Phase 2 Handoff

Phase 2 can begin from the verified code baseline once independently approved. The client still uses TypeScript across `client/src/` and `client/vite.config.ts`, and Tailwind v4 is still loaded in `client/src/styles/main.css` and the Vite plugin. Express and its Mongoose models are also still in TypeScript. Shared catalog modules are already JavaScript with declaration files.

For the planned frontend migration, first capture route and screenshot references. Next extract the page sections in `Home.tsx`, `Breed.tsx` and `Breeds.tsx`, and separate navigation behavior in `Layout.tsx` from its presentation. Convert components and client utilities incrementally to JavaScript, then compare authored CSS equivalents against the baseline before removing the Tailwind plugin and CSS import. Repeat the browser, API and asset checks throughout the migration.
