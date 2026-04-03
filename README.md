# react-trpc-turbo-base-template

A full-stack monorepo template using tRPC for end-to-end type safety between an Express API and a React SPA.

## Stack

| Layer      | Technology                                        |
| ---------- | ------------------------------------------------- |
| Monorepo   | pnpm workspaces + Turbo                           |
| Backend    | Express 5, tRPC 11, Zod 4                         |
| Frontend   | React 19, Vite 8, TanStack Router, TanStack Query |
| Language   | TypeScript 6                                      |
| Linting    | Oxlint                                            |
| Formatting | Oxfmt                                             |

## Project Structure

```
apps/
  api/    Express + tRPC server (port 3000)
  web/    React SPA (Vite, port 5173)
```

## Getting Started

Set environment variable in API

```bash
pnpm install
pnpm dev          # starts both api and web concurrently via Turbo
```

## Commands

```bash
pnpm dev           # run all apps in development mode
pnpm build         # build all apps
pnpm lint          # run oxlint across all apps
pnpm fmt           # format all files with oxfmt
pnpm fmt:check     # check formatting without writing
```

#### scoped via Turbo --filter

```bash
pnpm --filter @repo/web [commmand]
pnpm --filter @repo/api [commmand]
```

## Oxc Tooling

This project uses [Oxc](https://oxc.rs/) — a Rust-based JavaScript toolchain — for both linting and formatting.

### Oxlint

Per-app configs at `apps/api/.oxlintrc.json` and `apps/web/.oxlintrc.json`.

Run: `pnpm lint`

### Oxfmt

Single config at root `.oxfmtrc.json`.

Run: `pnpm fmt`

## Zed Editor

This repo includes premade settings for the Zed language server to correctly use Oxfmt to format files on save.
`.zed/settings.json` configures first-class Oxc support:

- **oxlint LSP** — runs `onType`, applies safe auto-fixes, treats unused disable directives as errors
- **oxfmt LSP** — formats on save

If you use Zed, everything works out of the box after [installing the Oxc extension](https://github.com/oxc-project/oxc-zed).
