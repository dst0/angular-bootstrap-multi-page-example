# 2026-12-13 — Committed TLS key and Angular 16 stack replaced

- **Status:** Resolved
- **Task/context:** Vulnerability sweep of the example: committed private key under `server/ssl`, committed `server/node_modules`, and Angular 16 / yarn lockfiles with 86 vulnerable packages.
- **Unexpected observation or failure:** The scaffolded specs had never passed (they referenced a template that no longer existed), and Karma 6 pulls a vulnerable `glob`/`rimraf` chain that has no fix.
- **Evidence:** `npm audit` reported moderate findings only through `karma`; after switching to the Vitest runner it reports 0.
- **Approaches tried:**
  - **Attempt:** Keep Karma on Angular 22.
    - **Outcome:** Did not work
    - **Why:** Karma itself depends on the vulnerable `glob`; no patched Karma exists.
  - **Attempt:** Vitest runner (jsdom) for unit tests and `node:test` for the mock server.
    - **Outcome:** Worked
    - **Why:** No browser needed and no vulnerable transitive packages.
- **Root cause:** Dependencies and generated artifacts (keys, `node_modules`, logs) were committed and never refreshed.
- **Resolution:** Angular 22 with the `application` builder, npm lockfile, Vitest, native TypeScript mock server that generates a throwaway certificate in memory. Components got `standalone: false` because Angular 19+ defaults to standalone.
- **Verification:** `npm audit` (0), `ng build`, `npm test`, `npm run test:server`, all run in CI.
- **Prevention/follow-up:** `.gitignore` blocks keys and certificates; CI runs `npm audit --audit-level=low`. The old key remains in git history and should be treated as compromised.
- **Reusable learning:** Generate dev certificates at runtime and never commit key material or `node_modules`.
- **References:** `.github/workflows/ci.yml`, `server/server.test.ts`
