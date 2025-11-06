# Docs MCP Template

Minimal Model Context Protocol (MCP) server for documentation workflows + Vitest global mocks.
This is a learning scaffold: the **tool implementations are production-ready functions**, while
the `src/server.ts` wiring shows a typical stdio server using the TypeScript SDK.

## What you get
- `generateSidebar` — scan a docs tree and emit a Docusaurus `sidebars.ts` (title-aware).
- `createMdx` — create an MDX file with front‑matter and starter sections.
- `applyRuleset` — simple rule pass to enforce headings/slug conventions.
- Vitest setup with **global mocks** to avoid per-test duplication.
- A tiny `agent-demo.ts` bridging an OpenAI model with MCP via tool calling (pseudo usage).

## Quick start
```bash
pnpm i
pnpm dev:server   # start MCP stdio server (for an agent to connect)
pnpm test
```

## Versioning
Pin exact versions to your org baseline. This template uses conservative ranges that work with Node 20–22.
