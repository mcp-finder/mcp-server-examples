# 05 — Weather API MCP Server (Python)

Wrap the free [Open-Meteo](https://open-meteo.com) weather API as an MCP tool. Demonstrates:

- **Real third-party API integration** with no API key required
- **Geocoding** before calling the forecast endpoint (two-step API flow)
- **Proper error responses** that propagate to the LLM
- **Python SDK** patterns for tool-only servers

## Run it

```bash
pip install -r requirements.txt
python server.py
```

## Tools exposed

| Tool | Description |
|------|-------------|
| `get_weather` | Current weather for any city name |
| `get_forecast` | 7-day forecast for any city |

## Connect to Claude Desktop

```json
{
  "mcpServers": {
    "weather": {
      "command": "python",
      "args": ["/absolute/path/to/05-weather-api/server.py"]
    }
  }
}
```

Ask Claude: *"What's the weather in Tbilisi right now?"*

## Where to take this next

- Cache geocoding results to cut latency
- Add tools for historical weather, marine forecasts, air quality
- Switch to a paid provider (OpenWeather, Tomorrow.io) for SLA-backed data

Audited weather MCPs are tracked at [MCPfinder.org](https://mcpfinder.org).

## See also

- [← Previous: web-search](../04-web-search)
- [Next: github-client →](../06-github-client)
