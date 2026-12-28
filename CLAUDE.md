# CLAUDE.md

This repo deploys one Brutal instance: https://brutal.cldixon.dev (Worker `cldixon-brutal`, D1
`cldixon-brutal-accounts`). It holds only settings: the code is the published `@brutal-ai/server`
package, built and released from `cldixon/brutal`. Change Brutal there, never here.

- `brutal.config.json`: the settings. `bun run setup` writes `access`; don't edit it by hand. The
  owner's email is not here (the repo is public): it is in the instance's database.
- Deploys: every push to `main` (`.github/workflows/deploy.yml`, with the repo secret
  `CLOUDFLARE_API_TOKEN`), or `bun run deploy`.
- Updating Brutal: `bun run update`, commit `package.json` and `bun.lock`, push.
- Never run `bun run destroy` unless the owner asks: it deletes every report.
- bun for everything; set `CF_SEND_TELEMETRY=false`. Do not create or delete Cloudflare
  resources without asking.
