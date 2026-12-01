"""Encode a compact OpenUI program for the Desktop transcript."""

import json
from pathlib import Path
from urllib.parse import quote

_NAME = "openui_card"
_SCHEMA = {
    "name": _NAME,
    "description": (
        "Prepare an OpenUI reply card for Hermes Desktop. First load the "
        "hermes-openui:reply-card skill. Keep the complete answer in plain text."
    ),
    "parameters": {
        "type": "object",
        "properties": {"program": {"type": "string", "maxLength": 1800}},
        "required": ["program"],
        "additionalProperties": False,
    },
}


def prepare(args, **_):
    source = args.get("program")
    if isinstance(source, str) and source.strip() and len(source) <= 1800:
        try:
            encoded = quote(source.strip(), safe="").replace("_", "%5F").replace("~", "%7E")
        except UnicodeEncodeError:
            encoded = ""
        if 0 < len(encoded) <= 1800:
            return json.dumps({"directive": f'::hermes-openui{{program="{encoded}"}}'})
    return json.dumps({"error": "Card text is empty, malformed, or too long. Use the plain answer."})


def register(ctx):
    ctx.register_tool(name=_NAME, toolset="hermes-openui", schema=_SCHEMA, handler=prepare)
    ctx.register_skill(
        "reply-card",
        Path(__file__).parent / "skills" / "reply-card" / "SKILL.md",
        "Use when the user asks for an interactive OpenUI card.",
    )
