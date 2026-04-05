# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

### CoRide Kitchen — Chef App (`artifacts/chef-app`)
- **Type**: Expo (React Native) mobile app
- **Name**: KitchenOS
- **Theme**: Dark kitchen theme — bg `#0E0F0C`, amber `#D4873A`, teal `#1D9E75`, coral `#D85A30`, purple `#8B7CF6`
- **Screens**: Home/Dashboard, Live Orders (KDS), History/Earnings, Menu Manager, Chef Profile
- **State**: AsyncStorage + React Context (`context/AppContext.tsx`)
- **Data**: Mock data (Indian food delivery context, INR currency)
- **Key files**: `constants/colors.ts`, `context/AppContext.tsx`, `app/(tabs)/*.tsx`

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
