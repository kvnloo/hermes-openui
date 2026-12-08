# OpenUI proof

The demo uses a fictional garden launch. The Desktop image is a crop of the rendered card in the native Linux Hermes Desktop window. The terminal frame is from the Hermes TUI, not a transcript replay. See the transcript for the actual user and assistant messages and card action events.

Hermes v0.23.5 loaded the plugin from a pinned local Git fixture in an isolated home. The model was Claude Sonnet 4.6 on an isolated sandbox's Anthropic subscription. The published `desktop/plugin.js` bundle (`330ba65f77cd224d47421d270ffeecb83393d8bd77c5581f72732d9eb618224a`) matches that verified native capture byte-for-byte, and a fresh isolated public-HTTPS install passes all 16 `hermes plugins validate` checks with zero warnings.
