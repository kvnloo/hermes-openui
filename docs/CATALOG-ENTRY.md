# Hermes OpenUI catalog draft

Status: draft for maintainer submission.

**Summary:** Add compact OpenUI Lang response cards to Hermes Desktop. Choose a follow-up or submit a short note in the chat that owns the card. The assistant includes a plain answer for the terminal and messaging.

**Install after release:** `hermes plugins install kvnloo/hermes-openui`. Enable the agent plugin in the active Hermes profile and its Desktop half in **Capabilities → Plugins**. Load the `hermes-openui:reply-card` skill to try a card.

**Permissions and data:** The plugin encodes card data for the transcript and submits explicit user actions through the Desktop composer. It needs no account sign-in, remote API, tool override, or background process of its own. It does not evaluate generated JavaScript. Submitted answers are ordinary chat messages and remain in the chat history.

**License and credit:** GPL-3.0. Uses the Ephemeral UI card shell and theme (GPL-3.0), the Glide static program gate (MIT), and OpenUI Lang (MIT). See `NOTICE.md` for pins and notices.
