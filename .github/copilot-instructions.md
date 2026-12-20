# PersonaStudio Repository Guidance

## Project shape

- PersonaStudio is a V1, build-time, JSON-driven static portfolio application built with React 19, TypeScript, Vite 8, and Tailwind CSS 4.
- The approved product architecture is documented in `PORTFOLIO_PLAN.md`; follow that plan and implement only the current phase rather than speculating beyond V1.
- The application is currently a minimal Vite scaffold (`src/App.tsx`, `src/main.tsx`, `src/index.css`). Do not assume the folders and section components proposed in the implementation plan already exist.
- Keep V1 free of backend, authentication, database, routing, CMS, admin UI, galleries, and generalized plugin infrastructure.

## Build, lint, and validation

Use npm and run commands from the repository root on Windows:

```powershell
npm install
npm run dev
npm run build
npm run lint
npm run preview
```

- `npm run build` runs strict TypeScript project builds followed by `vite build`.
- `npm run lint` runs Oxlint. Oxlint rules are configured in `.oxlintrc.json`.
- To lint one file, use `npx oxlint src/App.tsx` (replace the path as needed). There is currently no test script or test framework configured; do not claim a test command exists.

Before finishing an implementation, run `npm run lint` and `npm run build`. For UI work, also run `npm run dev` and manually inspect the relevant viewport/theme behavior.

## Architecture and data flow

- One portfolio is represented by one JSON file under `src/portfolios/`.
- The initial portfolio is `src/portfolios/meher.json`.
- Portfolio-specific content and presentation data belong in JSON. Shared behavior and structure belong in TypeScript and React.
- Introduce a shared contract such as `src/schemas/portfolio.types.ts`, and import the selected portfolio through one explicit build-time selector such as `src/app/activePortfolio.ts`.
- React must not infer or duplicate portfolio facts. Components should receive typed portfolio data and reusable presentation settings.
- The `sections` array is the source of truth for section visibility and order. Render enabled sections by stable IDs in array order; do not derive order from object property order or leave navigation links pointing to disabled/missing sections.
- V1 has one Editorial template. Do not create separate templates or dynamic multi-portfolio routing.

## JSON conventions

The portfolio contract is organized around:

- `meta`, `profile`, and `presentation`
- Ordered `sections`
- `capabilities`, `experience`, `projects`, `caseStudies`, `education`, `certifications`, and `contact`

Keep JSON readable and edit-friendly:

- Use stable string IDs for records and section IDs.
- Use literal unions in TypeScript for supported section IDs and theme modes.
- Use optional fields only for genuinely absent content.
- Gracefully omit empty headings, cards, links, and images.
- Do not put React components, executable code, CSS class lists, or rendering instructions in JSON.
- Check the active JSON against the shared TypeScript contract with `satisfies` or equivalent compile-time validation.
- Keep local assets in public asset namespaces. JSON should reference stable public paths such as `/portfolio-assets/meher/profile.png`.
- Do not invent facts, metrics, links, credentials, or employer/customer details.

## React and styling conventions

- Use strict TypeScript and avoid `any`.
- Keep section components typed and independent; a section should receive the data and presentation it needs rather than importing the portfolio JSON directly.
- Preserve `src/main.tsx` as the React entry point and `src/App.tsx` as the root composition point unless the implementation plan introduces a clearly organized app entry.
- Tailwind CSS is imported by `src/index.css`. Vite combines React and Tailwind through `vite.config.ts`.
- Use semantic theme tokens (for example background, foreground, muted, border, surface, and accent) rather than portfolio-specific colors in reusable components.
- Keep the Editorial direction restrained and premium: strong typography, purposeful whitespace, responsive layouts, accessible contrast/focus, and nonessential motion only.
- Navigation labels and targets come from `presentation.navigation`; verify targets against enabled section IDs.
- Theme toggle visibility is portfolio-configurable through `presentation.navigation.showThemeToggle`.
