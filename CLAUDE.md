# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Contact List PWA frontend built with Next.js 16, React 19, and TypeScript. Backend is a separate NestJS app running at `http://localhost:8080/api/v1/` (configured via `.env`). Authentication uses httpOnly cookies.

## Commands

- `npm run dev` — Start dev server (localhost:3000)
- `npm run build` — Production build
- `npm run lint` — ESLint
- No test runner configured yet (SPEC calls for Jest + React Testing Library)

## Tech Stack

- **Framework:** Next.js 16 with App Router (`src/app/`)
- **State:** Zustand for global state, React Hook Form + Zod for forms
- **Styling:** SCSS with BEM naming (sass ^1.98.0). Shared tokens in `src/styles/_variables.scss` and `src/styles/_mixins.scss`
- **Optimization:** React Compiler enabled (`next.config.ts`)
- **Fonts:** Geist Sans and Geist Mono (loaded in root layout)

## Path Aliases

`@/*` maps to `./src/*` (configured in `tsconfig.json`)

## Architecture (per SPEC.md)

- Reusable atomic design components
- Dedicated `lib/api/` folder for API integration with loading/success/error states
- Separate local (component) vs global (Zustand) state management
- Mobile-first design with sidebar nav and bottom navigation bar
- Backend API routes: `/contacts`, `auth/register`, `auth/login`, `logout`, `me`

## Key Conventions

- TypeScript strict mode
- Mobile-first, accessible UI (ARIA, keyboard nav, semantic HTML)
- React Hook Form with Zod schema validation for all forms
- Next.js Image component for optimized images


