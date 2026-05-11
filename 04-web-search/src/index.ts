#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

const apiKey = process.env.BRAVE_API_KEY;
if (!apiKey) {
  console.error("Set BRAVE_API_KEY to call the search API");
  process.exit(1);
}

const server = new Server(
  { name: "web-search", version: "0.1.0" },
  { capabilities: { tools: {} } }
);

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: "web_search",
      description: "Search the web with Brave Search. Returns top organic results.",
      inputSchema: {
        type: "object",
        properties: {
          query: { type: "string" },
          count: { type: "number", default: 5 },
        },
        required: ["query"],
      },
    },
  ],
}));

interface BraveResult {
  title: string;
  url: string;
  description: string;
}

server.setRequestHandler(CallToolRequestSchema, async (req) => {
  if (req.params.name !== "web_search") {
    throw new Error(`Unknown tool: ${req.params.name}`);
  }
  const { query, count = 5 } = req.params.arguments as { query: string; count?: number };

  const url = new URL("https://api.search.brave.com/res/v1/web/search");
  url.searchParams.set("q", query);
  url.searchParams.set("count", String(count));

  const resp = await fetch(url, {
    headers: { "X-Subscription-Token": apiKey, Accept: "application/json" },
  });

  if (!resp.ok) {
    throw new Error(`Search API returned ${resp.status}: ${await resp.text()}`);
  }

  const data = (await resp.json()) as { web?: { results?: BraveResult[] } };
  const results = data.web?.results ?? [];

  const formatted = results
    .map((r, i) => `${i + 1}. **${r.title}**\n   ${r.url}\n   ${r.description}`)
    .join("\n\n");

  return { content: [{ type: "text", text: formatted || "No results." }] };
});

const transport = new StdioServerTransport();
await server.connect(transport);
console.error("[web-search] ready");
