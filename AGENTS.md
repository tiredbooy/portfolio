# Portfolio

Projects live in `data/projects.ts`. Every user-facing string is `{ en, fa }`.

## Add a project

1. Append an object to `projects`. `image: null` uses the gradient cover. A new category goes in `data/types.ts` and `projectCategories`.
2. Add the same id, one-line offer, stack, and links to `public/llms.txt`.
3. Do not hand-edit `/api/projects`. That JSON is built from `data/projects.ts`.

## Commits

Local git identity only: `tiredbooy` / `mahdykazemyo1i2@gmail.com`. Origin stays `git@github.com-tiredbooy:tiredbooy/portfolio.git`. Never change global git config. Never switch origin to HTTPS.
