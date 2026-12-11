# TaskVibe

[![ci](https://github.com/maxbassoul/TASKVIBE/actions/workflows/ci.yml/badge.svg)](https://github.com/maxbassoul/TASKVIBE/actions/workflows/ci.yml)
![Node 22+](https://img.shields.io/badge/node-22%2B-blue?style=flat-square)
[![License: MIT](https://img.shields.io/badge/license-MIT-green?style=flat-square)](LICENSE)

TaskVibe turns informal Portuguese text into structured tasks (priority, category, deadline) with the Gemini API. Two rules matter: the model must not invent deadlines, and any task that implies an external or destructive action is flagged for human confirmation. The app executes no external action.

The first version was generated with Google AI Studio.

## Architecture

```mermaid
flowchart LR
    UI[React client] -->|POST /api/extract-tasks| API[Express server]
    API --> RL[Rate limiter]
    RL -->|key present| G[Gemini with response schema]
    RL -->|no key or API error| F[Rule-based fallback]
    G --> UI
    F --> UI
    UI --> M{External intent?}
    M -->|yes| C[Confirmation dialog]
```

Decisions are recorded in [`docs/adr/`](docs/adr/).

## Quickstart

```sh
npm ci
cp .env.example .env   # GEMINI_API_KEY is optional
npm run dev            # http://localhost:3000
```

Production: `npm run build && npm start`.

## Testing and quality

```sh
npm run typecheck
npm test
npm run build
```

## Known limits

- The rate limiter is in memory and covers a single instance.
- There is no user authentication. Do not expose a deployment with a paid key without adding it.
- The fallback parser is a keyword heuristic, and the confidence values returned by the API are fixed, not measured.
