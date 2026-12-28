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
| `races.ts` | Past results and coming races. A race without a `result` is still to come. `ballot: true` marks one without a confirmed place |
| `goal.ts` | The qualifying standard, safety margin, starting marathon and past cut-offs |
| `weeks/<Monday>.mdx` | A written summary for that week. The latest one leads the home page |

The headline, course position, charts, stars and weekly totals are all worked out from these files.

Only distance, time, pace and results are published. Leave out places, start times, heart rate and other health data, including in run names.

### Weekly update

1. Add the week's runs to the top of `runs.ts`.
2. Add `weeks/<Monday>.mdx`. When the plan changes, `<PlanChanges />` shows planned against now, as in `weeks/2026-12-21.mdx`.
3. Add a `result` to any race that was run.

`npm test` checks the dates, times, order and fields.

## Hosting

The site will live at https://project-bq.swinburne.dev. It is a private S3 bucket behind CloudFront, described in `infra/site.yaml`. Every push to `main` that passes the checks is uploaded by the `deploy` job in `.github/workflows/ci.yml`. GitHub signs in to AWS with a short-lived token, so there are no AWS keys to store.

### First-time setup

You need AWS credentials that can manage ACM, IAM, S3 and CloudFront, and access to the `swinburne.dev` DNS records at Gandi. Run the commands in one shell session. Without the AWS CLI on your machine, use CloudShell in the AWS console and upload `infra/site.yaml` to a folder called `infra`.

1. Request the certificate. CloudFront only accepts certificates from `us-east-1`; everything else is in `eu-west-2`.

   ```bash
   CERTIFICATE_ARN=$(aws acm request-certificate --region us-east-1 \
     --domain-name project-bq.swinburne.dev --validation-method DNS \
     --query CertificateArn --output text)
   ```

2. Print the validation record, and add it to `swinburne.dev` at Gandi. If the output is empty, wait a few seconds and run it again.

   ```bash
   aws acm describe-certificate --region us-east-1 --certificate-arn "$CERTIFICATE_ARN" \
     --query "Certificate.DomainValidationOptions[0].ResourceRecord"
   ```

   | Type | Name | Value |
   | --- | --- | --- |
   | CNAME | `Name` from the output, without `.swinburne.dev.` | `Value` from the output, with its final dot |

   Leave this record in place, because AWS uses it to renew the certificate. If `dig CAA swinburne.dev` lists any records, one of them must allow `amazon.com`.

3. Wait for the certificate to be issued. If the command times out, run it again.

   ```bash
   aws acm wait certificate-validated --region us-east-1 --certificate-arn "$CERTIFICATE_ARN"
   ```

4. Choose a preview password of 12 to 64 letters, digits, hyphens or underscores, with no spaces. Run this line on its own, then type the password.

   ```bash
   read -rsp "Preview password: " PREVIEW_PASSWORD
   ```

   Then create the stack.

   ```bash
   aws cloudformation deploy --region eu-west-2 --stack-name projectbq \
     --template-file infra/site.yaml --capabilities CAPABILITY_IAM \
     --parameter-overrides CertificateArn="$CERTIFICATE_ARN" PreviewPassword="$PREVIEW_PASSWORD"
   ```

   If the account already has a GitHub OIDC provider, add `GitHubOidcProviderArn=<its ARN>` to the overrides.

5. Read the outputs.

   ```bash
   aws cloudformation describe-stacks --region eu-west-2 --stack-name projectbq \
     --query "Stacks[0].Outputs" --output table
   ```

6. Add a second record at Gandi, which points the address at the site.

   | Type | Name | Value |
   | --- | --- | --- |
   | CNAME | `project-bq` | `DistributionDomain` from the outputs, with a final dot |

7. In the GitHub repository, under Settings > Secrets and variables > Actions > Variables, set `AWS_DEPLOY_ROLE_ARN` to the value of `DeployRoleArn` (it starts with `arn:aws:iam::`) and `SITE_BUCKET` to the value of `BucketName`.
8. Under Actions > CI, choose "Run workflow" on `main`. Open https://project-bq.swinburne.dev and sign in as `bq` with the preview password.

The deploy role trusts this repository by name and ID, on `main` only. If the repository is renamed or moved, update `GitHubSubject`.

## Analytics

Google Analytics loads only after a visitor accepts the cookie question, and each visitor can change their mind at `/privacy`. The code is in `src/components/analytics.tsx`.

The property's measurement ID is `NEXT_PUBLIC_GA_ID` in `.github/workflows/ci.yml`. It is public, not a secret. Local builds don't set it, so they have no analytics and no question. To try it locally, run `NEXT_PUBLIC_GA_ID=G-TEST npm run dev`.

The privacy page says that Google signals are off and that event data is kept for two months, so keep the property set that way.

## Preview password

The site is public when `PreviewPassword` is empty. This command turns the password off. To turn it on again, set 12 to 64 letters, digits, hyphens or underscores instead; the user name is `bq`. Settings left out of `--parameter-overrides` keep their current value.

```bash
aws cloudformation deploy --region eu-west-2 --stack-name projectbq \
  --template-file infra/site.yaml --capabilities CAPABILITY_IAM \
  --parameter-overrides PreviewPassword=""
```
