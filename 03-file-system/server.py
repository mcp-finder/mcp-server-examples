#!/usr/bin/env python3
"""File-system MCP server example.

Exposes files under ROOT_PATH as MCP resources the model can list and read.
Read-only; refuses any path that escapes ROOT_PATH.
"""

import asyncio
import mimetypes
import os
import sys
from pathlib import Path

from mcp.server import Server
from mcp.server.stdio import stdio_server
from mcp.types import Resource, TextResourceContents

ROOT = Path(os.environ.get("ROOT_PATH", ".")).resolve()
if not ROOT.is_dir():
    print(f"ROOT_PATH must be a directory: {ROOT}", file=sys.stderr)
    sys.exit(1)

server = Server("file-system")


@server.list_resources()
async def list_resources() -> list[Resource]:
    resources = []
    for path in ROOT.rglob("*"):
        if path.is_file():
            rel = path.relative_to(ROOT)
            mime, _ = mimetypes.guess_type(str(path))
            resources.append(
                Resource(
                    uri=f"file:///{rel}",
                    name=str(rel),
                    mimeType=mime or "text/plain",
                )
            )
    return resources


@server.read_resource()
async def read_resource(uri: str) -> str:
    rel = uri.removeprefix("file:///")
    target = (ROOT / rel).resolve()
    if not str(target).startswith(str(ROOT)):
        raise ValueError("Path traversal not allowed")
    return target.read_text(encoding="utf-8", errors="replace")


async def main():
    async with stdio_server() as (read, write):
        await server.run(read, write, server.create_initialization_options())


if __name__ == "__main__":
    print("[file-system] ready", file=sys.stderr)
    asyncio.run(main())
