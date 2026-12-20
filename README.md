# PersonaStudio

PersonaStudio is a static, build-time portfolio application built with React,
TypeScript, Vite, and Tailwind CSS. One JSON file contains a portfolio's
content and presentation configuration.

## Requirements

- Node.js 20 or newer
- npm

## Setup

```powershell
npm install
npm run dev
```

The development server prints the local URL. Use `npm run preview` to preview
the production build after running `npm run build`.

## Available commands

```powershell
npm run dev
npm run lint
npm run build
npm run preview
```

`npm run build` runs strict TypeScript project builds and creates the static
site in `dist/`.

## Portfolio selection

The active portfolio is selected explicitly in
`src/app/activePortfolio.ts`:

```ts
import meherPortfolio from "../portfolios/meher.json";
```

To switch portfolios, replace this import with the desired JSON file. The
selected JSON is checked against `src/schemas/portfolio.types.ts` during the
build. The application supports one active Editorial portfolio at build time;
it does not add runtime routing.

## Editing a portfolio

Portfolio data lives in `src/portfolios/<portfolio-id>.json`.

- `meta`, `profile`, and `presentation` control identity and presentation.
- `sections` controls section visibility and rendering order.
- `capabilities`, `experience`, `projects`, `caseStudies`, `education`,
  `certifications`, and `contact` contain the portfolio content.
- Keep stable string IDs for sections and records.
- Use optional fields only for content that is genuinely absent.
- Navigation targets must match enabled section IDs.

Do not put React components, CSS class lists, or executable rendering logic in
JSON.

The initial portfolio is `src/portfolios/meher.json`. `satisfies Portfolio`
and focused runtime checks in `activePortfolio.ts` validate theme modes and
section IDs.

## Local assets

Place portfolio assets in a matching public namespace:

```text
public/
  portfolio-assets/
    <portfolio-id>/
      profile.png
      project-image.png
```

Reference assets from JSON using public paths, for example:

```json
{
  "profileImage": "/portfolio-assets/meher/profile.png"
}
```

Use optimized local image formats and meaningful JSON `alt` text. The
`meher.json` portfolio currently references assets under
`public/portfolio-assets/meher/`; add or replace only files you are authorized
to publish. Missing optional images are omitted by the UI rather than breaking
the layout.

## Adding another portfolio

1. Create `src/portfolios/second.json`.
2. Follow the shape of `src/portfolios/meher.json` and
   `src/schemas/portfolio.types.ts`.
3. Add its assets to `public/portfolio-assets/second/`.
4. Change the JSON import in `src/app/activePortfolio.ts`.
5. Run `npm run lint` and `npm run build`.

No React section component or template change is required to replace the
active portfolio.

## Deployment

The `dist/` directory is a complete static site.

### Root-domain hosting

Deploy the contents of `dist/` directly to a host such as Netlify or Vercel.
No server-side application or routing configuration is required.

### GitHub Pages

For a repository-subdirectory deployment, configure Vite's `base` in
`vite.config.ts` to the repository path, for example:

```ts
export default defineConfig({
  base: "/repository-name/",
  plugins: [react(), tailwindcss()],
});
```

Build and publish the `dist/` directory with the host's GitHub Pages workflow.
The public asset paths in JSON must match the deployed base path.

## Quality checks

Before delivery or deployment, run:

```powershell
npm run lint
npm run build
npm run preview
```
