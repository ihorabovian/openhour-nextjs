<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Project rules

## Project

- Portfolio landing pages built with Next.js (App Router), React, TypeScript and Tailwind CSS.
- Target audience: clients in North America (US and Canada).
- Layouts may take inspiration from well-known marketing sites, but nothing is copied: brand name, logo, copy, images, video and fonts are always original or properly licensed (free stock, generated, or open-source fonts).

## Language

- Everything in the repository is written in English: UI copy, alt text, metadata, code, comments, commit messages, docs.
- Use US English spelling and North American conventions: `$` prices, `MM/DD/YYYY` dates, imperial units only where natural for the subject, `(555) 555-0123` phone format.

## Skills

Skills live in `.agents/skills/` (symlinked into `.claude/skills/`). Load the matching skill before starting the task it covers; do not rely on memory of its contents.

| Skill | Use it when | Mode |
| --- | --- | --- |
| `frontend-design` | Planning or building any page, section or visual component; choosing palette, type, layout, motion; writing UI copy | Always for UI work |
| `vercel-react-best-practices` | Writing, reviewing or refactoring React components, Next.js pages, data fetching, images, fonts, bundle size | Always for React/Next.js code |
| `js-conventions` | Writing or editing any `.ts`, `.tsx`, `.js`, `.mjs` file | Always for code |
| `shadcn` | Adding or composing interactive primitives: navigation menu, mobile sheet, accordion (FAQ), carousel, dialog, tabs, tooltip, form fields | When a primitive is needed |
| `git-naming` | Creating any commit or pull request title | Always for git |
| `grill-me` | Stress-testing a plan before building a new page or major section | On request |
| `find-skills` | A task needs capabilities none of the installed skills cover | On request |
| `caveman` | Every reply to the user in chat: short, no long walls of text. Never applies to repository content (code, copy, docs, commits) | Always for chat replies |

### Workflow by task

1. **New page or section**
   1. `frontend-design`: write the design plan first (palette as hex tokens, typefaces and roles, ASCII wireframe, principles), review it against the brief, then build.
   2. `shadcn`: pick primitives for interactive parts instead of hand-rolling behavior.
   3. `vercel-react-best-practices` + `js-conventions`: apply while writing the code.
2. **Editing existing components:** `js-conventions` + `vercel-react-best-practices`; add `frontend-design` if the change is visual.
3. **Performance work** (images, video, fonts, bundle, Lighthouse): `vercel-react-best-practices`.
4. **Commits and PRs:** `git-naming`.

### Resolving conflicts between skills

- **The project brief beats `frontend-design` defaults.** If the brief pins a visual direction (for example, "editorial look inspired by a specific site"), follow it and use `frontend-design` for the decisions the brief leaves open.
- **The design beats `shadcn` styling rules.** Use shadcn for behavior and accessibility. Express the visual design through theme tokens in `globals.css` and component variants, not ad-hoc overrides.
- **Readability beats micro-optimization.** The hot-path rules in `js-conventions` (typed arrays, monomorphic functions, `Object.create(null)`) apply only to real hot loops, which a landing page rarely has.

## Quality floor

- Responsive from 360px up to 1920px+.
- Visible keyboard focus, semantic HTML, alt text on every meaningful image.
- Respect `prefers-reduced-motion` for every animation.
- Use `next/image` and `next/font`; lazy-load media below the fold.
- `npm run lint` and `npm run build` pass before any commit.
