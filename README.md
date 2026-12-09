# react-trpc-turbo-base-template

A full-stack monorepo template using tRPC for end-to-end type safety between an Express API and a React SPA.

## Stack

| Layer      | Technology                                        |
| ---------- | ------------------------------------------------- |
| Monorepo   | pnpm workspaces + Turbo                           |
| Backend    | Express 5, tRPC 11, Zod 4                         |
| Frontend   | React 19, Vite 8, TanStack Router, TanStack Query |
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
pnpm typecheck     # type-check all apps
pnpm lint          # run oxlint (type-aware) across the whole repo
pnpm fmt           # format all files with oxfmt
pnpm fmt:check     # check formatting without writing
```

#### scoped via Turbo --filter

```bash
pnpm --filter @repo/web [commmand]
pnpm --filter @repo/api [commmand]
```

## Oxc Tooling

This project uses [Oxc](https://oxc.rs/) for both linting and formatting.

### Oxlint

Single config at root `.oxlintrc.json`, with type-aware rules (`no-deprecated`, `no-floating-promises`) enabled. Web-only rules (React, a11y) live in an `overrides` entry for `apps/web/**`.

Run: `pnpm lint`

### Oxfmt

Single config at root `.oxfmtrc.json`.

Run: `pnpm fmt`

## Zed Editor

This repo includes premade settings for the Zed language server to correctly use Oxfmt to format files on save.
If you use Zed, everything works out of the box after [installing the Oxc extension](https://github.com/oxc-project/oxc-zed).
