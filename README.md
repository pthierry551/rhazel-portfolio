# Rhazel Galura, portfolio

Portfolio site built with Next.js (App Router), React and TypeScript. Every page is generated as static HTML.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm test` | Test the logic behind the interactive sketches |
| `npm run typecheck` | Type-check |

## Where things are

| To change | Edit |
| --- | --- |
| Contact details, services, skills, career | `lib/content.ts` |
| Project text, colours, stack, links | `lib/projects.ts` |
| Colours, type, layout | `app/globals.css` |
| Headline wording | `app/page.tsx` |
| Falling headline | `components/FallingText.tsx` |
| Animation | `components/Motion.tsx`, with the styles under "Motion" in `app/globals.css` |
| Interactive sketches | `components/demos/`, with their logic in `lib/demo.ts` |

To add a project, add an entry to `lib/projects.ts` and a screenshot to `public/work/`. Its page is created from that entry. Fill in `contribution` to describe your part in it. To add an interactive sketch, register a component under the same slug in `components/demos/index.tsx`.

The interactive sketches run in the browser on sample data. They illustrate each product's core idea and are not the products themselves.
