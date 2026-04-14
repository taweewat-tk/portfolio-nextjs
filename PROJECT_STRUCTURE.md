# Project Structure Guide (DDD Pattern)

This project follows a **Domain-Driven Design (DDD)** approach within a Next.js App Router environment. Use this guide to maintain architectural integrity.

## Core Principles

- **Domain-Centric:** Logic resides in `src/modules`.
- **UI-Logic Separation:** `src/app` handles routing/layouts; `src/modules` handles business logic and domain UI.
- **Strict Shared Layer:** `src/shared` is for stateless/reusable primitives only.

---

## Directory Map

### 1. `src/app/` (The Routing Layer)

- **Role:** Framework-specific routing, Next.js layouts, and server actions.
- **Rule:** Keep components here minimal. Delegate complex UI to `src/modules`.

### 2. `src/modules/` (The Domain Layer)

- **Structure:** `[domain]/[feature]/...`
- **Isolation:** Each module should be as self-contained as possible.
- **Components:** Feature-specific UI (e.g., `OrderTable.tsx`, `UserCard.tsx`).
- **Store:** Local state management for that specific domain.

### 3. `src/shared/` (The Infrastructure Layer)

- **Role:** Cross-cutting concerns.
- **Services:** API client instances (Axios/Fetch), interceptors.
- **Components:** Design system atoms (Buttons, Inputs) or generic UI.

---

## Import Rules & Constraints (For AI)

1. **Path Aliases:** Always use `@/` for `src/`.
2. **One-Way Flow:** - `app` -> `modules` -> `shared` (Allowed)
   - `shared` -> `modules` (FORBIDDEN)
3. **Colocation:** Keep tests (`.test.tsx`) and styles next to their implementation files.
4. **Naming:**
   - Components: PascalCase (e.g., `AuthButton.tsx`)
   - Hooks/Utils: camelCase (e.g., `useAuth.ts`, `formatDate.ts`)

---

## Technical Stack Reference

- **Framework:** Next.js (App Router)
- **UI Library:** MUI (Material UI)
- **State:** Zustand (Global in `shared/store`, Module-specific in `modules/*/store`)
- **Validation:** Zod
