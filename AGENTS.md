# OpenBase agent rules

## Toolchain
- Node.js and pnpm are pinned in mise.toml. Run every node and pnpm command through `mise exec --`.

## Verify before you finish
- `mise exec -- pnpm typecheck`
- `mise exec -- pnpm build`

## Conventions
- ESM only. Relative imports end with `.js`.
- Type-only imports use `import type`.
- Shared dependency versions live in the catalog in pnpm-workspace.yaml. Ask before adding a dependency.
- NestJS is built with plain `tsc`. Do not use the Nest CLI.
- Code, comments and commits are in English. Commits follow Conventional Commits.

## Boundaries
- `apps/api/src/` is written by hand. Do not edit it unless the task says so.
- Never read or edit `.env`. Use `.env.example`.

## Scope
- Do only what the task asks. One task is one small commit.