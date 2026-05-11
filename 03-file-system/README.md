# 03 — File System MCP Server (Python)

Expose a directory as MCP resources the model can list and read. Demonstrates:

- **Resources** (not just tools) — for read-only data
- **MIME type detection** so the model knows it's reading markdown vs JSON vs plain text
- **Path-traversal protection** — never let the model read outside the allowed root
- **Python SDK** usage (vs the TypeScript examples elsewhere in this repo)

## Run it

```bash
pip install -r requirements.txt
ROOT_PATH=/path/to/some/folder python server.py
```

## Connect to Claude Desktop

```json
{
  "mcpServers": {
    "files": {
      "command": "python",
      "args": ["/absolute/path/to/03-file-system/server.py"],
      "env": { "ROOT_PATH": "/Users/you/Documents/notes" }
    }
  }
}
```

Then in Claude: *"List the resources available, then read the README."*

## Why Python for this one?

The official MCP Python SDK is shorter for resource-heavy servers. Tool-heavy servers tend to be cleaner in TypeScript. Use whichever language fits the underlying API you're wrapping.

## Compare to the official filesystem server

The [official filesystem MCP](https://github.com/modelcontextprotocol/servers/tree/main/src/filesystem) supports read + write + search. This example is read-only and ~40 lines so you can read the whole thing.

For production, prefer the official server (or a hardened fork listed on [MCPfinder.org](https://mcpfinder.org)).

## See also

- [← Previous: database-query](../02-database-query)
- [Next: web-search →](../04-web-search)
