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
| `npm test` | Test the logic behind the prototypes |
| `npm run typecheck` | Type-check |

## Where things are

| To change | Edit |
| --- | --- |
| Contact details, services, skills, career | `lib/content.ts` |
| Project text, colours, stack, links | `lib/projects.ts` |
| Colours, type, layout | `app/globals.css` |
| Headline wording | `app/page.tsx` |
| Letter physics | `components/PhysicsText.tsx` |
| Prototypes | `components/demos/`, with their logic in `lib/demo.ts` |

To add a project, add an entry to `lib/projects.ts`. Its case study page is created from that entry. To give it a prototype, register a component under the same slug in `components/demos/index.tsx`.

The prototypes run in the browser on sample data. They make no network requests and use no real AI model.
