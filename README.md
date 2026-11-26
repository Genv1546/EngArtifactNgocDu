# Far & Field

Far & Field is an outdoor field journal with a full-width landscape homepage, two original short reads, and an introduction to the journal. The landscapes are illustrated with generated photography; the stories are creative writing, not trail guides.

## Run locally

Use Node 24 and pnpm. Run `pnpm install`, then `netlify dev --port 8889`, and open `http://localhost:8889`. Netlify Dev serves the Image CDN URLs used by the journal.

The site uses React, TypeScript, TanStack Start, and Vite. Site metadata lives in `src/data/site.ts`, stories in `src/data/dispatches.ts`, and original images in `public/img/`. There’s no database, signup, or backend service to configure.

## Publish

Publish a production deploy on Netlify. If visitor access is restricted, open **Project configuration → General → Visitor access → Project visibility** and choose **Public** after the production deploy succeeds. The website’s visitor access is separate from source repository visibility.
