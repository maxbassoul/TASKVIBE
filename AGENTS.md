# AGENTS.md

- The Gemini key is read only in `server.ts`. Never send it to the client.
- Never execute external actions; keep the confirmation step (`docs/adr/`).
- Server helpers live in `server/` and need tests in `tests/`.
- Before a pull request: `npm run typecheck`, `npm test`, `npm run build`.
- If this file and the code disagree, follow the code and report it.
