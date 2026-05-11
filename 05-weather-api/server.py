#!/usr/bin/env python3
"""Weather MCP server example using Open-Meteo (no API key required)."""

import asyncio
import sys

import httpx
from mcp.server import Server
from mcp.server.stdio import stdio_server
from mcp.types import TextContent, Tool

server = Server("weather")
http = httpx.AsyncClient(timeout=10)


async def geocode(city: str) -> tuple[float, float, str]:
    r = await http.get(
        "https://geocoding-api.open-meteo.com/v1/search",
        params={"name": city, "count": 1},
    )
    r.raise_for_status()
    data = r.json()
    if not data.get("results"):
        raise ValueError(f"City not found: {city}")
    hit = data["results"][0]
    return hit["latitude"], hit["longitude"], f"{hit['name']}, {hit.get('country', '')}"


@server.list_tools()
async def list_tools() -> list[Tool]:
    return [
        Tool(
            name="get_weather",
            description="Current weather for any city.",
            inputSchema={
                "type": "object",
                "properties": {"city": {"type": "string"}},
                "required": ["city"],
            },
        ),
        Tool(
            name="get_forecast",
            description="7-day weather forecast for any city.",
            inputSchema={
                "type": "object",
                "properties": {"city": {"type": "string"}},
                "required": ["city"],
            },
        ),
    ]


@server.call_tool()
async def call_tool(name: str, args: dict) -> list[TextContent]:
    city = args["city"]
    lat, lon, label = await geocode(city)

    if name == "get_weather":
        r = await http.get(
            "https://api.open-meteo.com/v1/forecast",
            params={"latitude": lat, "longitude": lon, "current_weather": True},
        )
        r.raise_for_status()
        cw = r.json()["current_weather"]
        return [
            TextContent(
                type="text",
                text=f"{label}: {cw['temperature']}°C, wind {cw['windspeed']} km/h",
            )
        ]

    if name == "get_forecast":
        r = await http.get(
            "https://api.open-meteo.com/v1/forecast",
            params={
                "latitude": lat,
                "longitude": lon,
                "daily": "temperature_2m_max,temperature_2m_min,precipitation_sum",
                "timezone": "auto",
            },
        )
        r.raise_for_status()
        d = r.json()["daily"]
        lines = [f"7-day forecast for {label}:"]
        for i, day in enumerate(d["time"]):
            lines.append(
                f"  {day}: {d['temperature_2m_min'][i]}°C — {d['temperature_2m_max'][i]}°C, "
                f"precip {d['precipitation_sum'][i]} mm"
            )
        return [TextContent(type="text", text="\n".join(lines))]

    raise ValueError(f"Unknown tool: {name}")


async def main():
    async with stdio_server() as (read, write):
        await server.run(read, write, server.create_initialization_options())


if __name__ == "__main__":
    print("[weather] ready", file=sys.stderr)
    asyncio.run(main())
