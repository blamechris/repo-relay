# Contributing to repo-relay

Thanks for helping out. Bug reports, feature ideas and pull requests are all welcome.

## Development setup

Requires Node.js 22 or newer and npm.

```bash
git clone https://github.com/blamechris/repo-relay.git
cd repo-relay
npm ci
```

Useful commands:

| Command | What it does |
|---------|--------------|
| `npm run build` | Compile TypeScript to `dist/` |
| `npm run dev` | Run the CLI with `tsx` (needs the environment variables listed in the README) |
| `npm run lint` | ESLint |
| `npm test` | Vitest suite |
| `npm run typecheck` | `tsc --noEmit` |

The action runs the compiled `dist/cli.js`, and `dist/` is committed. If your change touches runtime code in `src/`, run `npm run build` and include the resulting `dist/` changes in the same pull request.

## Before you open a pull request

CI runs lint, tests and the typecheck, so run them locally first:

```bash
npm run lint && npm test && npm run typecheck
```

- Add or update tests for behavior changes. Tests live next to the code in `__tests__` directories.
- Update the README or `examples/` if you change user-facing behavior, inputs or the generated workflow.
- Keep a pull request focused on one change.

## Conventions

- Branch names: `feat/...`, `fix/...`, `docs/...`, `chore/...`, optionally with an issue suffix such as `fix/retry-bug-#123`.
- Commit messages: `type(scope): description`, for example `fix(ci): handle cancelled workflow status`. Types are feat, fix, refactor, docs, chore, style and perf.
- Pull requests are squash-merged into `main`, which is protected, so all changes go through a pull request.
- For larger changes, open an issue first to agree on the approach.

## Releases

Consumers reference `blamechris/repo-relay@v1`, so maintainers move the `v1` tag after a release. Contributors do not need to do this.

## Reporting security issues

Please do not open a public issue for a vulnerability. See [SECURITY.md](SECURITY.md).
