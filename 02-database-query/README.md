# 02 — Database Query MCP Server (TypeScript, SQLite)

Expose a SQLite database as MCP tools the LLM can query safely. Demonstrates:

- **Tool that takes a SQL query** as input
- **Schema introspection** so the model knows what tables exist
- **Read-only enforcement** to prevent destructive queries
- **Result formatting** as JSON in the response

## Run it

```bash
npm install
npm run build
DATABASE_PATH=./sample.db npm start
```

A sample SQLite file ships in the repo so you can try it immediately.

## Tools exposed

| Tool | Description |
|------|-------------|
| `list_tables` | Returns the names of all tables in the database. |
| `describe_table` | Returns column names and types for a given table. |
| `query` | Runs a read-only SQL `SELECT` and returns rows as JSON. |

## Connect to Claude Desktop

```json
{
  "mcpServers": {
    "sqlite-demo": {
      "command": "node",
      "args": ["/absolute/path/to/02-database-query/dist/index.js"],
      "env": { "DATABASE_PATH": "/absolute/path/to/sample.db" }
    }
  }
}
```

Then ask Claude: *"What tables are in the database, and how many rows does each have?"*

## Security note

This example whitelists `SELECT` statements via a regex check. For production, parse the SQL properly (e.g. with `sql-parser-cst`) or — better — use a database role that physically can't write.

For pre-built, audited database MCPs (Postgres, MySQL, Mongo, BigQuery, Snowflake, ClickHouse), see the [database category at MCPfinder.org](https://mcpfinder.org).

## See also

- [← Previous: hello-world](../01-hello-world)
- [Next: file-system →](../03-file-system)
