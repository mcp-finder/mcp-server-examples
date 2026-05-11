# MCP Server Examples — How to Build Model Context Protocol Servers

A collection of working, minimal **MCP server examples** showing how to build Model Context Protocol servers from scratch. Each example is fewer than 100 lines, runs without any extra tooling, and works with Claude Desktop, Cursor, Cline, and other MCP clients.

> Looking for ready-to-install MCP servers instead of building one? Browse the curated registry at [MCPfinder.org](https://mcpfinder.org).

---

## What you'll learn

Building an MCP server is simpler than most tutorials make it look. By the end of this repo you'll know:

- How to register **tools** an LLM can call
- How to expose **resources** an LLM can read
- How to handle **errors** the way the protocol expects
- How to test your server with the **MCP Inspector**
- How to package it for **Claude Desktop**, **Cursor**, and other clients

Every example is self-contained — no shared dependencies, no monorepo magic.

---

## Examples

| # | Example | Language | What it teaches |
|---|---------|----------|-----------------|
| 1 | [hello-world](./01-hello-world) | TypeScript | The smallest possible MCP server — one tool, no dependencies beyond the SDK |
| 2 | [database-query](./02-database-query) | TypeScript | Wrap a SQL database as MCP tools with schema introspection |
| 3 | [file-system](./03-file-system) | Python | Expose a directory as readable + writable MCP resources |
| 4 | [web-search](./04-web-search) | TypeScript | Call an external HTTP API and stream results back |
| 5 | [weather-api](./05-weather-api) | Python | Real-world API integration with proper error handling |
| 6 | [github-client](./06-github-client) | TypeScript | OAuth-style token handling for authenticated APIs |

---

## How to run any example

```bash
# TypeScript examples:
cd 01-hello-world
npm install
npm run build
npm start

# Python examples:
cd 03-file-system
pip install -r requirements.txt
python server.py
```

Then point your MCP client at the running server. See each example's README for the exact `claude_desktop_config.json` snippet.

---

## What is the Model Context Protocol?

[MCP](https://modelcontextprotocol.io) is an open standard from Anthropic that lets AI assistants connect to external tools and data through a single protocol. Before MCP, every AI client built bespoke integrations for every tool — Claude needed a Slack plugin, Cursor needed a separate Slack plugin, and so on. MCP collapses that to one server per tool, consumed by any compatible client.

An MCP server exposes three things:

- **Tools** — functions the model can call (`send_message`, `query_db`, `create_issue`).
- **Resources** — read-only data the model can pull in (files, query results, API responses).
- **Prompts** — reusable prompt templates the client can parameterize.

If you want to see what's possible without building anything yet, the [MCPfinder directory](https://mcpfinder.org) lists 500+ working servers with install snippets.

---

## How to test your MCP server

The official [MCP Inspector](https://github.com/modelcontextprotocol/inspector) gives you a browser UI to call your server's tools manually without a real client:

```bash
npx @modelcontextprotocol/inspector node dist/index.js
```

Use it to verify:

1. Your tool list returns the correct schema.
2. Each tool handles its arguments correctly.
3. Errors return as proper MCP error responses (not stdout text — which corrupts the JSON-RPC stream).

---

## Common mistakes to avoid

| Mistake | Fix |
|---------|-----|
| Writing to `stdout` for logs | Use `console.error` / `sys.stderr` — `stdout` belongs to the JSON-RPC stream |
| Returning raw objects from tool handlers | Always wrap in `{ content: [{ type: "text", text: ... }] }` |
| Forgetting to `JSON.stringify` complex data | The `text` field must be a string, not an object |
| Hard-coding paths | Read from env vars or args so users can configure |
| Skipping the schema | Without an `inputSchema`, the LLM has no idea how to call your tool |

---

## Publishing your server

Once your server works:

1. Push it to GitHub with a clear README.
2. Tag the repo with `mcp` and `mcp-server` topics.
3. **List it on [MCPfinder.org](https://mcpfinder.org)** to get a verified profile, install snippet, and reliability tracking. This is how most users actually discover MCP servers in practice — the searchable registry is the main entry point.

---

## More resources

- [Official MCP documentation](https://modelcontextprotocol.io)
- [TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk)
- [Python SDK](https://github.com/modelcontextprotocol/python-sdk)
- [Awesome MCP Servers](https://github.com/YOUR-USERNAME/awesome-mcp-servers) — curated server list
- [MCPfinder.org](https://mcpfinder.org) — server discovery with reliability scores

---

## License

MIT. Use any code here as a starting point for your own MCP server.

---

*Part of the [MCPfinder.org](https://mcpfinder.org) ecosystem — trust signals for the Model Context Protocol.*
