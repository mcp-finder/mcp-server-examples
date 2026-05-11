#!/usr/bin/env node
import Database from "better-sqlite3";
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

const dbPath = process.env.DATABASE_PATH;
if (!dbPath) {
  console.error("Set DATABASE_PATH to your sqlite file");
  process.exit(1);
}
const db = new Database(dbPath, { readonly: true });

const server = new Server(
  { name: "database-query", version: "0.1.0" },
  { capabilities: { tools: {} } }
);

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: "list_tables",
      description: "List all tables in the database.",
      inputSchema: { type: "object", properties: {} },
    },
    {
      name: "describe_table",
      description: "Show columns and types of a table.",
      inputSchema: {
        type: "object",
        properties: { table: { type: "string" } },
        required: ["table"],
      },
    },
    {
      name: "query",
      description: "Run a read-only SQL SELECT statement.",
      inputSchema: {
        type: "object",
        properties: { sql: { type: "string" } },
        required: ["sql"],
      },
    },
  ],
}));

server.setRequestHandler(CallToolRequestSchema, async (req) => {
  const { name, arguments: args = {} } = req.params;

  if (name === "list_tables") {
    const rows = db
      .prepare("SELECT name FROM sqlite_master WHERE type='table'")
      .all();
    return { content: [{ type: "text", text: JSON.stringify(rows, null, 2) }] };
  }

  if (name === "describe_table") {
    const table = (args as { table: string }).table;
    const cols = db.prepare(`PRAGMA table_info(${table})`).all();
    return { content: [{ type: "text", text: JSON.stringify(cols, null, 2) }] };
  }

  if (name === "query") {
    const sql = (args as { sql: string }).sql.trim();
    if (!/^select\s/i.test(sql)) {
      throw new Error("Only SELECT statements are allowed.");
    }
    const rows = db.prepare(sql).all();
    return { content: [{ type: "text", text: JSON.stringify(rows, null, 2) }] };
  }

  throw new Error(`Unknown tool: ${name}`);
});

const transport = new StdioServerTransport();
await server.connect(transport);
console.error("[database-query] ready");
