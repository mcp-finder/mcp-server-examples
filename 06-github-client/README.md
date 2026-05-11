# 06 — GitHub Client MCP Server (TypeScript)

Authenticated API access pattern. Demonstrates:

- **Token-based auth** read from an environment variable
- **Multiple related tools** sharing a single client instance
- **Pagination handling** for list endpoints
- **Structured tool output** so the LLM can chain operations

## Run it

```bash
npm install
npm run build
GITHUB_TOKEN=ghp_yourtoken npm start
```

Create a fine-scoped token at https://github.com/settings/tokens — only `repo:read` is needed for this example.

## Tools exposed

| Tool | Description |
|------|-------------|
| `get_repo` | Repository metadata (stars, language, last push) |
| `list_issues` | Issues with filtering by state and label |
| `get_file_contents` | Read a file from any public repo |

## Connect to Claude Desktop

```json
{
  "mcpServers": {
    "github": {
      "command": "node",
      "args": ["/absolute/path/to/06-github-client/dist/index.js"],
      "env": { "GITHUB_TOKEN": "ghp_yourtoken" }
    }
  }
}
```

## Production alternative

The [official GitHub MCP server](https://github.com/modelcontextprotocol/servers/tree/main/src/github) supports the full API surface (PRs, branches, releases, workflows, more). This example is a minimal subset for learning the auth pattern.

Browse all maintained GitHub-related MCPs on [MCPfinder.org](https://mcpfinder.org).

## See also

- [← Previous: weather-api](../05-weather-api)
- [Back to index](../README.md)
