# Richmond Glenn Viloria — Personal Portfolio

Source for [rgviloria.vercel.app](https://rgviloria.vercel.app), presenting my work as an AI-native Product Engineer with a progressive-disclosure architecture: an editorial homepage overview backed by detailed, slug-routed project case studies.

## Stack

- [SvelteKit](https://svelte.dev/docs/kit) (Svelte 5 runes) + TypeScript
- [Tailwind CSS](https://tailwindcss.com/) v4
- Deployed on [Vercel](https://vercel.com/) via `@sveltejs/adapter-vercel` (`nodejs22.x` local build runtime)
- [Vitest](https://vitest.dev/) for unit/component tests, [Playwright](https://playwright.dev/) for E2E verification

## Project structure

- `src/routes/+page.svelte` — editorial homepage composed from section modules in `src/lib/sections/` (`HeroSection`, `IntroSection`, `ProjectsSection`, `ApproachSection`, `CapabilitiesSection`, `AboutSection`, `ContactSection`)
- `src/routes/projects/[slug]/` — prerendered project case studies sourced from `src/lib/data/projects.ts` (with `/projects/quest-wall` redirecting permanently to `/projects/farmrpg-quest-tracker`)
- `src/routes/sitemap.xml/+server.ts` — XML sitemap generated dynamically from visible project entries
- `src/lib/data/profile.ts` — identity, positioning, approach, capabilities, background, and contact data
- `src/lib/data/projects.ts` — structured project previews, architecture decisions, trade-offs, and separated implementation status
- `src/lib/components/ProjectDiagram.svelte` — accessible architectural workflow diagrams
- `src/lib/actions/reveal.ts` — `IntersectionObserver` scroll-reveal action honoring `prefers-reduced-motion`
- `src/lib/utils/period.ts` — date formatting helpers for ongoing vs. completed project periods

## Developing

Install dependencies, then start the dev server:

```bash
npm install
npm run dev
```

## Building

```bash
npm run build
```

Preview the production build locally with `npm run preview`.

## Checks

```bash
npm run check               # svelte-check + TypeScript
npm run lint                # prettier + eslint
npx vitest run --project server
npm run test:e2e            # Playwright E2E
```
