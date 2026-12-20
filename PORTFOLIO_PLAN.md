# PersonaStudio --- V1 Implementation Plan

**Version:** V1\
**Status:** Updated to the approved JSON-driven portfolio data model\
**Product:** PersonaStudio

## 1. Product vision

PersonaStudio is a reusable, configuration-driven platform for building
professional portfolio websites. The shared React application renders
different portfolios from separate JSON data files. The UI, section
components, template and theme system are reusable; person- or
team-specific content lives in JSON.

V1 is a developer-configured static website. It does not include
authentication, a database, an admin dashboard, a visual editor or
runtime multi-tenant routing.

The first visual template is Editorial. The initial data instance is
`meher.json`.

## 2. Agreed technology and scope

  -----------------------------------------------------------------------
  Area                                V1 decision
  ----------------------------------- -----------------------------------
  Framework                           React

  Language                            TypeScript

  Build tool                          Vite

  Styling                             Tailwind CSS

  Icons                               Lucide React

  Portfolio content                   One JSON file per portfolio

  Data contract                       Shared TypeScript types

  Portfolio selection                 Build-time

  Template                            One Editorial template

  Themes                              Configurable default theme with
                                      optional light/dark toggle

  Media                               Local assets; one optional featured
                                      image per project or case study

  Deployment                          Static build; compatible with
                                      GitHub Pages, Netlify and Vercel

  Backend/database                    None

  Authentication/admin UI             None

  Galleries/carousels                 Out of scope

  Multiple template implementations   Out of scope
  -----------------------------------------------------------------------

Do not add dependencies or infrastructure without a concrete V1 need.

## 3. Core architecture rule

**One portfolio = one JSON file containing all portfolio-specific
content and presentation data.**

Examples:

``` text
src/
  portfolios/
    meher.json
    person-2.json
    engineering-team.json
  schemas/
    portfolio.types.ts
  app/
    activePortfolio.ts
  engine/
  sections/
  components/
  templates/
    editorial/
  theme/

public/
  portfolio-assets/
    meher/
    person-2/
    engineering-team/
```

Use the exact project scaffold conventions where practical. The paths
above are the intended logical organization, not a requirement to create
empty folders.

Do not create one folder per person. Do not split a portfolio's content
into multiple TypeScript files.

## 4. JSON data contract

Each portfolio JSON file contains all data that can vary between
portfolio instances.

The agreed top-level organization is:

``` text
portfolio.json
├── meta
├── profile
├── presentation
│   ├── navigation
│   ├── hero
│   ├── about
│   ├── capabilities
│   ├── experience
│   ├── projects
│   ├── caseStudies
│   ├── education
│   ├── certifications
│   ├── engineeringPhilosophy
│   └── contact
├── sections
├── capabilities
├── experience
├── projects
├── caseStudies
├── education
├── certifications
└── contact
```

### 4.1 `meta`

Contains portfolio identity and metadata such as `id`, schema/data
version, language and optional update date.

### 4.2 `profile`

Contains factual identity data, for example name, professional title,
location, profile image, email and social links.

### 4.3 `presentation`

Contains UI-facing copy and presentation choices that vary by
portfolio: - Navigation brand label, item labels/targets and
theme-toggle visibility. - Hero eyebrow, headline, description, image
visibility and CTA labels/targets. - About section title, heading,
description and highlights. - Section headings and descriptions for
capabilities, experience, projects, case studies, education and
certifications. - Engineering philosophy heading and principles. -
Contact heading, description and CTA label.

Do not hardcode portfolio-specific headings, descriptions, CTA labels or
navigation text in React components.

### 4.4 `sections`

An ordered array controls which sections render and in what order. Each
item has a stable section ID and an `enabled` boolean. The engine
renders enabled sections in array order. The renderer must not infer
order from object property order.

### 4.5 Content collections

-   `capabilities`: grouped professional capabilities and skills.
-   `experience`: roles, organizations, dates, responsibilities and
    technologies.
-   `projects`: project title, summary, description, role, technologies,
    optional image and links.
-   `caseStudies`: problem, context, approach, technical decisions,
    implementation, outcomes, technologies and optional image.
-   `education`: institution, qualification, field and dates.
-   `certifications`: credential name, issuer, date and optional URL.
-   `contact`: contact CTA and other contact-specific display data.

Keep the JSON readable and editable. Do not put React components,
executable code, CSS classes or rendering functions in JSON.

## 5. Data and presentation boundaries

-   **JSON:** Portfolio-specific facts, content, labels, navigation,
    section copy, section order/visibility and per-portfolio
    presentation options.
-   **TypeScript:** Shared interfaces/types describing the JSON contract
    and compile-time checks.
-   **React:** Reusable presentation and interaction logic.
-   **Tailwind/theme tokens:** Shared visual system, with configurable
    theme values.
-   **Assets:** Local images referenced by portfolio JSON.

The JSON should describe what to display, not how to implement the UI.
Avoid embedding arbitrary Tailwind class names in JSON.

## 6. Type safety and validation

Create a shared TypeScript contract, for example
`src/schemas/portfolio.types.ts`, that describes the complete JSON
structure.

Requirements: - Type every top-level property and nested collection. -
Use literal unions for supported section IDs and theme modes. - Use
optional properties only where content is genuinely optional. - Avoid
`any`. - Import the selected JSON using TypeScript JSON module
support. - Check the imported JSON against the shared contract using
`satisfies` where supported by the project's TypeScript setup. - If
useful, add lightweight runtime validation for essential fields and
duplicate section IDs. Do not add a validation library unless
justified. - Handle absent optional content without rendering empty
headings, blank cards or broken images.

The TypeScript contract must reflect the actual JSON shape. Do not
create separate TypeScript data objects that duplicate the JSON.

## 7. Build-time portfolio selection

Use one simple, explicit selection file, such as
`src/app/activePortfolio.ts`, that imports one JSON file and exports the
typed active portfolio.

Example:

``` ts
import meherPortfolio from "../portfolios/meher.json";

export const activePortfolio = meherPortfolio;
```

The actual import path should follow the final project structure.

To create another portfolio: 1. Add another JSON file under
`src/portfolios/`. 2. Add that portfolio's local assets under its own
asset namespace. 3. Change the active JSON import. 4. Build and deploy
the selected portfolio.

Do not implement dynamic profile routing or multi-tenant hosting in V1.

## 8. Section engine

Implement a simple typed section registry or switch. It should: 1. Read
the ordered `sections` array. 2. Skip disabled sections. 3. Render the
matching reusable section component. 4. Pass the appropriate typed data
and presentation settings. 5. Gracefully handle optional or empty
content.

Supported sections: - Hero - About - Capabilities - Projects - Case
Studies - Experience - Engineering Philosophy - Education -
Certifications - Contact

Navigation should use configured labels and target IDs. Ensure section
IDs and navigation targets are consistent. If a target section is
disabled, do not render a broken navigation link.

Do not build a generalized plugin architecture.

## 9. Editorial visual direction

The design should feel premium, restrained and professional rather than
like a generic dashboard.

-   Strong typographic hierarchy.
-   Purposeful whitespace and clear reading flow.
-   Restrained configurable accent color.
-   Subtle borders and surface contrast.
-   Carefully composed project and case-study presentation.
-   Consistent spacing, radii and typography.
-   Responsive behavior designed intentionally for small screens.

### Theme behavior

-   Define semantic theme tokens using CSS variables.
-   Connect Tailwind utilities to those tokens using the installed
    Tailwind version's supported setup.
-   Use semantic tokens such as background, foreground, muted, border,
    surface and accent.
-   Apply the configured default theme.
-   Show the toggle only when the selected portfolio's
    presentation/configuration enables it.
-   Persist a visitor's choice locally only if implemented simply and
    without another dependency.
-   Keep both themes readable and accessible.

## 10. Media

-   Use local, optimized images.
-   Reference images from JSON using stable public asset paths.
-   Support one optional featured image per project or case study.
-   Support an optional profile image.
-   Use meaningful alt text from JSON where an image is displayed.
-   Provide a graceful layout when an image is absent.
-   Do not implement galleries, carousels, uploads or media management.

Do not publish confidential employer screenshots, source code, customer
data or internal system details.

## 11. Suggested implementation phases

### Phase 1 --- JSON contract and portfolio selection

Tasks: - Inspect the approved `meher.json` data shape. - Create shared
TypeScript types matching the JSON exactly. - Enable/verify JSON module
support in TypeScript. - Add the build-time active portfolio import. -
Add minimal compile-time or runtime validation where appropriate. - Do
not create UI components yet.

Acceptance: - `meher.json` imports successfully. - The imported data is
checked against the shared contract. - No duplicated TypeScript
portfolio content exists. - A second JSON file could follow the same
contract. - Type checking and production build pass.

### Phase 2 --- Theme foundation and shared layout

Tasks: - Define semantic design tokens. - Configure Tailwind to use
those tokens. - Implement shared page layout, header, footer, buttons,
section headings and social links. - Implement configured default theme
and optional toggle. - Use configured navigation labels and targets.

Acceptance: - Both themes render correctly. - Theme behavior is
controlled by portfolio data/configuration. - Shared layout works on
mobile and desktop. - No person-specific text is hardcoded in
components.

### Phase 3 --- Section engine and Editorial template

Tasks: - Implement ordered section rendering. - Implement
enabled/disabled behavior. - Build the Editorial page composition. -
Keep section components typed and independent.

Acceptance: - Sections render in JSON-configured order. - Disabled
sections do not render. - Navigation targets correspond to rendered
sections. - Adding another portfolio does not require editing section
components.

### Phase 4 --- Implement portfolio sections

Implement in small groups: 1. Hero, About and Contact. 2. Capabilities
and Experience. 3. Projects and Case Studies. 4. Engineering Philosophy,
Education and Certifications.

Acceptance: - All displayed copy and content comes from JSON. - Optional
fields are handled gracefully. - Missing images do not break layout. -
Case studies display problem, approach, decisions, implementation and
outcomes distinctly. - No invented facts or metrics.

### Phase 5 --- Responsive polish and accessibility

Tasks: - Review mobile, tablet and desktop layouts. - Check keyboard
operation and visible focus. - Check contrast, heading hierarchy and
image alt text. - Respect reduced-motion preferences if animations are
added. - Keep animations subtle and nonessential.

Acceptance: - No horizontal overflow at common viewport widths. -
Content remains readable on mobile. - Interactive controls have
accessible names and visible focus. - Both themes remain legible.

### Phase 6 --- Static build and documentation

Tasks: - Verify production build and asset paths. - Document setup,
active portfolio selection, JSON editing, local assets and deployment. -
Document the JSON contract and how to add another portfolio.

Acceptance: - Static production build succeeds. - A second portfolio can
be added by supplying a conforming JSON file and assets, then changing
the active selection. - No person-specific UI code is required.

## 12. Quality checks

Keep testing proportional to V1: - TypeScript type check. - Oxlint, if
configured. - Production build. - Focused tests for section ordering,
visibility and portfolio selection if a test setup already exists or can
be added minimally. - Manual review of responsive layouts and both
themes.

Do not build a large test framework before the core experience renders.

## 13. V1 non-goals

Do not implement: - Authentication or user accounts. - Database or
remote content APIs. - Visual/admin portfolio editor. - SaaS
subscriptions or billing. - Runtime multi-portfolio routing. - Multiple
visual templates. - Image galleries or carousels. - Upload/media
management. - CMS integration. - Analytics dashboard. - Complex
animation framework. - Plugin marketplace or generalized extension
system.

## 14. Cline + Qwen execution rules

1.  Read this plan and inspect the repository before editing.
2.  Work on one phase at a time.
3.  Before each phase, list files expected to change and their
    responsibilities.
4.  Do not rewrite the scaffold or change the agreed stack.
5.  Do not add dependencies without explaining why they are necessary.
6.  Use the existing package manager and installed versions.
7.  Keep TypeScript strict and avoid `any`.
8.  Treat JSON as the source of portfolio-specific content.
9.  Never hardcode a person's name, headings, CTA labels, experience,
    skills or project content in shared UI components.
10. Do not invent portfolio facts, metrics, links or credentials.
11. After each phase, run the relevant type check and production build.
12. Do not proceed to the next phase until the current phase meets its
    acceptance criteria.
13. Report changed files, commands, results and blockers.

### Reusable phase prompt

> Read `PORTFOLIO_PLAN.md` completely and inspect the existing
> repository. Implement only Phase \[N\]: \[PHASE NAME\]. Follow the
> approved JSON-driven architecture. Portfolio-specific content and UI
> copy must come from the selected portfolio JSON, not hardcoded React
> components. First list the files you intend to create or modify and
> their responsibilities. Preserve the existing scaffold and
> dependencies. Do not implement later phases or add speculative
> abstractions. Run the relevant type check and production build, fix
> issues introduced by your changes, and report exact files changed,
> commands run, results and blockers. Do not invent portfolio facts.

### Final verification prompt

> Review the implementation against the V1 acceptance criteria in
> `PORTFOLIO_PLAN.md`. Verify that the UI is driven by the selected
> JSON, sections respect configured order and visibility, navigation
> targets are valid, themes work, responsive layout is usable, optional
> content and images are handled, and a second portfolio can be selected
> by changing the JSON import without changing UI components. Run
> available type check, lint and production build commands. Report each
> criterion as pass, fail or not verified with evidence. Do not add
> features outside V1.

## 15. V1 completion definition

PersonaStudio V1 is complete when: - The Editorial portfolio builds as a
static site. - One JSON file contains each portfolio's content and
presentation copy. - Shared TypeScript types describe and check the JSON
contract. - The active portfolio is selected at build time. - All agreed
sections are driven by JSON. - Sections can be enabled, disabled and
reordered. - Branding and theme behavior are configurable. - The
optional theme toggle works. - Projects and case studies support one
optional featured image. - A second portfolio can be added without
person-specific UI changes. - Setup, JSON editing and deployment are
documented.

**Implementation baseline:** If the existing scaffold differs, adapt
file paths and commands while preserving the agreed JSON-driven
architecture and V1 scope.
