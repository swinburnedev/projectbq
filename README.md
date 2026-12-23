# Project BQ

A static site that follows Andy Swinburne's attempt to qualify for the Boston Marathon and finish the six original marathon majors.

Next.js (static export), TypeScript, Tailwind CSS and shadcn/ui components. There is no server and no database.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # calculations and content checks
npm run lint
npm run typecheck
npm run build      # writes the site to ./out
```

## Content

Everything on the site comes from `src/content`:

| File | Holds |
| --- | --- |
| `runs.ts` | The training log, newest first |
| `races.ts` | Past results and coming races. A race without a `result` is still to come |
| `goal.ts` | The qualifying standard, safety margin, starting marathon and past cut-offs |
| `weeks/<Monday>.mdx` | A written summary for that week. The latest one leads the home page |

The headline, course position, charts, stars and weekly totals are all worked out from these files.

Only distance, time, pace and results are published. Leave out places, start times, heart rate and other health data, including in run names.

### Weekly update

1. Add the week's runs to the top of `runs.ts`.
2. Add `weeks/<Monday>.mdx`.
3. Add a `result` to any race that was run.

`npm test` checks the dates, times, order and fields.

## Before launch

- Remove `robots` from `src/app/layout.tsx`, which currently keeps the site out of search engines.
- Choose hosting. `./out` can go on any static host. With S3 behind CloudFront, requests for folders need to resolve to their `index.html`.
