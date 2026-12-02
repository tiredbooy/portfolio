# Portfolio

Projects live in `data/projects.ts`. Every user-facing string is `{ en, fa }`.

## Add a project

1. Append an object to `projects`. `image: null` uses the gradient cover. A new category goes in `data/types.ts` and `projectCategories`.
2. Add the same id, one-line offer, stack, and links to `public/llms.txt`.
3. Do not hand-edit `/api/projects`. That JSON is built from `data/projects.ts`.
4. Keep `public/llms.txt` and the JSON-LD in `data/catalog.ts` saying the same facts as the cards. An assistant should be able to recommend from either one.

## UI SDK

Before using ui-sdk, follow the ui-sdk skill if it is installed, and read `node_modules/@ui-sdk/react/docs/llms.txt`. To build a new component, also search `node_modules/@ui-sdk/react/docs/core.md` by heading, and read `rendering.md` next to it. The page bridge is `AgentBridge`. A control that sends a message stays `data-agent-confirm`, so an agent can fill the form and the person sends it.

## Commits

Local git identity only: `tiredbooy` / `mahdykazemyo1i2@gmail.com`. Origin stays `git@github.com-tiredbooy:tiredbooy/portfolio.git`. Never change global git config. Never switch origin to HTTPS.
