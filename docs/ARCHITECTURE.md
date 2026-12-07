# EQUIRA architecture

The Breed Library uses URL-owned discovery state and two optional projections of the existing breeds endpoint. The directory guide and search contract document filtering, mode parity, and the isolated comparison tray. [Breed Library](BREED_DIRECTORY.md) · [Search and filter contract](BREED_SEARCH_AND_FILTERS.md)

EQUIRA is an npm workspace with a React and Vite browser app, a native Node.js and Express API, and a shared JavaScript catalog. Each workspace uses ES modules. The root owns dependency installation, linting, tests, and the combined build and development commands.

## Browser app

| Path | Responsibility |
| --- | --- |
| `client/src/main.jsx` | Mounts React in StrictMode and loads Fontsource and authored styles. |
| `client/src/App.jsx` | Defines client routes, lazy page imports, and the catch-all route. |
| `client/src/pages/` | Coordinates route parameters, URL state, catalog hooks, SEO, and page composition. |
| `client/src/components/layout/` | Site shell, navigation configuration, mobile controls, global search, and footer. |
| `client/src/components/ui/` | Shared photos, credits, source links, loading and error panels, and page introductions. |
| `client/src/components/{home,breeds,compare,learning}/` | Feature components shared by pages or extracted from their presentation. |
| `client/src/services/catalogApi.js` | Public API base, query strings, JSON requests, timeout and cancellation, and structured errors. |
| `client/src/hooks/` | React bindings for catalog requests, recovery, SEO, and fragment navigation. |
| `client/src/animations/` | Scoped GSAP motion for editorial content and navigation overlays, including reduced motion and cleanup. |
| `client/public/` | Bundled photography, the brand mark, and the default robots file. |

Add pages and components as PascalCase JSX files. Use camelCase JavaScript names for hooks and utilities. Put route, filter, and pagination state in the page that coordinates it, and keep presentation sections focused on their props. Use the existing catalog request and hook modules for new reads. The root layout keeps the loading boundary in main and handles route scroll and focus. The navbar coordinates the Learn disclosure and the mutually exclusive mobile and search dialogs. React Router keeps comparison selections and directory filters in the URL. [Navigation architecture](NAVIGATION.md)

## CSS

`client/src/styles/main.css` sets stylesheet order. `reset.css` provides browser normalizations in a low-priority native CSS layer. `variables.css` defines the Moss & Moonlight palette, semantic roles, typography, spacing, widths, control dimensions, and motion. `global.css` and `typography.css` cover focus, layout and text defaults. The `components/` and `pages/` stylesheet groups hold feature selectors. Navigation and footer retain scoped responsive styles. `responsive.css` holds the shared 940 px, 720 px, and 540 px adjustments and reduced motion.

Keep semantic class names and cascade order when changing a component. The main layout wrapper uses fluid gutters and a 78rem maximum. The wide comparison wrapper uses a 90rem maximum, and the article measure is 72ch. Shared button, photo, card, form, and status styles live in the component or page stylesheets. [Design system](DESIGN_SYSTEM.md)

## API and shared catalog

| Path | Responsibility |
| --- | --- |
| `server/src/index.js` | Starts the HTTP listener, connects to MongoDB when configured, and handles shutdown. |
| `server/src/app.js` | Configures Helmet, CORS, rate limiting, routing, and structured API errors. |
| `server/src/config/` | Loads and validates server settings and manages MongoDB connection retries. |
| `server/src/routes/` and `server/src/controllers/` | Register public GET routes and validate input before calling catalog services. |
| `server/src/services/` | Provides catalog reads and the existing operator-only sync and import routines. |
| `server/src/models/` | Defines the six Mongoose models and their existing indexes. |
| `server/src/scripts/` | Provides local seed, content sync, and media import entry points. |
| `shared/` | Exports catalog, measurements, photos, and research modules for both runtimes. Curated inputs live in `shared/data/`. |

Use `@equira/shared` and its documented subpaths for cross-runtime logic. Keep environment settings and database access in the API. Vite exposes `VITE_API_URL` and `VITE_SITE_URL` through an explicit allowlist. Production requires `MONGODB_URI` and `CLIENT_ORIGIN`. The local `npm run start:preview` launcher explicitly selects the bundled catalog for its own API process.

## Verification and deployment

Run `npm ci`, `npm run lint`, `npm test`, and `npm run build` from the root. `npm run dev` starts both workspaces. Run `npm run test:browser` with development services running, add `-- --all-breeds` for a full catalog sweep, and use `npm run test:navigation` for overlay and keyboard verification. The server build checks module syntax and starts directly with `npm start`. Vite builds the frontend into `client/dist/` for Vercel's SPA routing. Render uses the existing workspace and health endpoint.

For environment variables, public endpoints, and startup commands, see the [README](../README.md). For the design foundation and migration verification, see the [Phase 3 report](PHASE_03_REPORT.md).
