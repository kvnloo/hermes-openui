from importlib.util import module_from_spec, spec_from_file_location
from pathlib import Path
from urllib.parse import unquote
import json
import re

root = Path(__file__).resolve().parent
spec = spec_from_file_location("openui_candidate", root / "__init__.py")
mod = module_from_spec(spec)
spec.loader.exec_module(mod)
program = 'root = ReplyCard("Choose a launch update", "Pick a format, or add a note about what to cover.", [Choice("Short update"), Choice("Detailed update"), Note("Note for the agent", "Send note")])'
marker = json.loads(mod.prepare({"program": program}))["directive"]
assert len(marker) < 2048
encoded, = re.fullmatch(r'::hermes-openui\{program="([A-Za-z0-9%.\-]+)"\}', marker).groups()
assert unquote(encoded) == program
for invalid in (None, "", "😀" * 1500, "\ud800", "x" * 1801):
    assert "error" in json.loads(mod.prepare({"program": invalid}))
(root / "fixture-directive.json").write_text(json.dumps(encoded), encoding="utf-8")
print("tool: valid program encoded, five invalid transport inputs refused")
