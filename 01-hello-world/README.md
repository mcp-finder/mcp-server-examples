# 01 — Hello World MCP Server (TypeScript)

The simplest possible MCP server. One tool: `say_hello`. Zero dependencies beyond the SDK.

## Run it

```bash
npm install
npm run build
npm start
```

## Connect to Claude Desktop

```json
{
  "mcpServers": {
    "hello-world": {
      "command": "node",
      "args": ["/absolute/path/to/01-hello-world/dist/index.js"]
    }
  }
}
```

Ask Claude: *"Use the say_hello tool to greet Maria."* You'll see the tool fire.

## What this example teaches

- The minimum viable MCP server is ~30 lines.
- Tools need a `name`, `description`, `inputSchema`, and a handler.
- Use `console.error` for logs, never `console.log` (stdout belongs to JSON-RPC).

## See also

- [Next example: database-query →](../02-database-query)
- [Find more MCP servers at MCPfinder.org](https://mcpfinder.org)
