# cldixon-brutal

The [Brutal](https://thatsbrutal.fyi) instance at https://brutal.cldixon.dev, deployed from this
repository. It holds only settings (`brutal.config.json`); the code is
[`@brutal-ai/server`](https://www.npmjs.com/package/@brutal-ai/server), from
[cldixon/brutal](https://github.com/cldixon/brutal).

This is a folder as `bun create brutal-ai` makes it, so it is also an example of one. To make your
own, see [thatsbrutal.fyi/docs/install](https://thatsbrutal.fyi/docs/install).

- **Deploy**: push to `main` (the repository secret `CLOUDFLARE_API_TOKEN`), or `bun run deploy`.
- **Update**: `bun run update`, then commit `package.json` and `bun.lock`.
- **Check**: `bun run status`, or `bun run test` to file, read and delete a report.
- `bun run brutal help` lists every command.
