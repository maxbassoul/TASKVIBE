# ADR-0002: The Gemini key stays on the server, with a fallback parser

Status: accepted. Recorded retroactively on 2026-12-11.

## Context
A key shipped to the browser can be copied.

## Decision
Only the Express server reads `GEMINI_API_KEY`. Without a key, or when the
call fails, a rule-based parser answers and the response says it is simulated.

## Consequences
- The app runs without a key.
- The server must limit usage, because the endpoint spends the owner's quota.
