# Hermes OpenUI

Hermes OpenUI adds compact OpenUI Lang cards to the Desktop transcript. Choose a follow-up or send a note. Each action becomes a normal user message in the chat that owns the card. The assistant includes a complete text answer for the terminal and messaging.

## Install

Run `hermes plugins install kvnloo/hermes-openui`. If you skipped activation during install, run `hermes plugins enable hermes-openui --no-allow-tool-override`. In Desktop, turn on **Hermes OpenUI** under **Capabilities → Plugins**. Ask for an OpenUI card to choose the format for a launch update.

## Build and verify

Run `bash vendor-inputs.sh` to check out the pinned Glide and Ephemeral UI sources. To use existing clean checkouts at the same revisions, set `GLIDE_SOURCE` and `EPHEMERAL_UI_SOURCE` instead.

1. Run `npm ci` and `npx playwright install chromium`.
2. Run `python3 -I check-tool.py`, `node build.mjs`, `node build.mjs --check`, and `node check.mjs`.
3. Run `hermes plugins doctor --ci .` and `bash check-install.sh` with Hermes v0.23.5 or later.

The browser check uses a synthetic card and a mock composer. It does not qualify the native Desktop composer or model behavior. The local install check uses a fresh `HERMES_HOME` and a local Git fixture. It does not push anything.

## License

Hermes OpenUI is GPL-3.0. See [NOTICE.md](NOTICE.md) for the GPL-3.0 Ephemeral UI source pin and the MIT components included in the bundle.
