# 04 — Web Search MCP Server (TypeScript)

Wrap a web search API as an MCP tool. Demonstrates:

- **Calling an external HTTP API** from inside a tool handler
- **Environment-variable secrets** (API keys never in code)
- **Result formatting** — converting JSON to markdown the LLM can quote from
- **Rate limit & error handling** — what to do when the upstream fails

This example uses the free [Brave Search API](https://search.brave.com/help/api). Substitute Tavily, Exa, Serper, or any other search API by editing one function.

## Run it

```bash
npm install
npm run build
BRAVE_API_KEY=your_key npm start
```

Get a free Brave API key at https://search.brave.com/help/api (no credit card needed).

## Connect to Claude Desktop

```json
{
  "mcpServers": {
    "search": {
      "command": "node",
      "args": ["/absolute/path/to/04-web-search/dist/index.js"],
      "env": { "BRAVE_API_KEY": "your_key" }
    }
  }
}
```

## Production-grade alternatives

For real workloads use one of the maintained search MCPs:

- [Brave Search MCP (official)](https://github.com/modelcontextprotocol/servers/tree/main/src/brave-search)
- [Exa MCP](https://github.com/exa-labs/exa-mcp-server)
- [Tavily MCP](https://github.com/tavily-ai/tavily-mcp)
- [Firecrawl MCP](https://github.com/mendableai/firecrawl-mcp-server)

Compare reliability scores on [MCPfinder's web-search category](https://mcpfinder.org).

## See also

- [← Previous: file-system](../03-file-system)
- [Next: weather-api →](../05-weather-api)
