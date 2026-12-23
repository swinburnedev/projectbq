# Project BQ

A static site that follows one runner's attempt to qualify for the Boston Marathon and finish the six original marathon majors.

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

## Hosting

The site is a private S3 bucket behind CloudFront, described in `infra/site.yaml`. Every push to `main` that passes the checks is uploaded by the `deploy` job in `.github/workflows/ci.yml`. GitHub signs in to AWS with a short-lived token, so there are no AWS keys to store.

### First-time setup

1. Create the stack, with AWS credentials that can manage IAM, S3 and CloudFront. Choose a preview password of 12 to 64 letters, digits, hyphens or underscores.

   ```bash
   read -rs PREVIEW_PASSWORD
   aws cloudformation deploy --region eu-west-2 --stack-name projectbq \
     --template-file infra/site.yaml --capabilities CAPABILITY_IAM \
     --parameter-overrides PreviewPassword="$PREVIEW_PASSWORD"
   ```

   If the account already has a GitHub OIDC provider, add `GitHubOidcProviderArn=<its ARN>` to the overrides.

2. Read the outputs.

   ```bash
   aws cloudformation describe-stacks --region eu-west-2 --stack-name projectbq \
     --query "Stacks[0].Outputs" --output table
   ```

3. In the GitHub repository, under Settings > Secrets and variables > Actions > Variables, set `AWS_DEPLOY_ROLE_ARN` and `SITE_BUCKET` from the outputs.
4. Under Actions > CI, choose "Run workflow" on `main`. Open `SiteUrl` and sign in as `bq` with the preview password.

The deploy role trusts this repository by name and ID, on `main` only. If the repository is renamed or moved, update `GitHubSubject`.

## Launch

1. Remove `robots` from `src/app/layout.tsx`, which keeps the site out of search engines.
2. Turn the password off by running the deploy command again with `PreviewPassword=""`. Later stack updates keep whatever was set last.
