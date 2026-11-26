# Far & Field

Far & Field is a small editorial site built with React, TypeScript, TanStack Start, and Vite. It has no application backend or persistent data.

- `src/routes/` defines the home page, root document, and shared metadata. Do not edit the generated route tree.
- `src/components/FieldHome.tsx` renders the homepage and opens each dispatch with a native dialog.
- `src/data/dispatches.ts` contains the journal copy and image metadata; `src/data/site.ts` contains site-level metadata.
- `src/styles.css` contains the palette, typography, responsive layout, focus styling, and reduced-motion rules.
- `public/img/` holds the original artwork. Deliver it via the Netlify Image CDN, and use Netlify Dev to see those URLs locally.

Keep the site readable without accounts or client-side data fetching. Use real anchors for section navigation, keep dialog labels and controls keyboard-accessible, and put any new stories in the dispatch data file. Use pnpm with the checked-in lockfile.
