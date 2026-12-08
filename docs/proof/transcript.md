# Native Hermes Desktop transcript

Fictional demo. Runtime: claude-sonnet-4-6, billing provider: anthropic, API calls: 9.

## User

Make an interactive OpenUI card about a fictional community garden launch. Load hermes-openui:reply-card and call openui_card. Offer Short update, Detailed update, and a Note for the agent field with a Send note button. Keep a complete text fallback.

## Assistant

Here's the community garden launch update — pick a format or drop a note below:

---

**🌱 Maplewood Community Garden — Grand Opening This Saturday!**

After 18 months of planning, fundraising, and soil prep, the Maplewood Community Garden officially opens its gates this Saturday, December 5th at 10 AM. We have 42 raised beds, a tool-share shed, a rain-water collection system, and a pollinator meadow strip along the east fence. Founding plot-holders get a welcome kit with seed packets and a trowel. All are welcome for the ribbon-cutting ceremony — refreshments provided by the Maplewood Bakers Collective.

To get a garden update, reply with one of these options:
- **Short update** — a quick one-paragraph summary you can share on social media or a newsletter
- **Detailed update** — a full write-up covering all key milestones, features, and next steps
- Or type a **note** (e.g. "focus on the pollinator meadow" or "write it for kids") and hit **Send note** to steer the update

## Tool: openui_card

{"directive": "::hermes-openui{program=\"root%20%3D%20ReplyCard%28%22%F0%9F%8C%B1%20Maplewood%20Community%20Garden%20Launch%22%2C%20%22Opening%20Saturday%2C%20Dec%205.%2042%20beds%2C%20tool%20shed%2C%20rain%20collection%20%26%20pollinator%20meadow.%20Pick%20an%20update%20format.%22%2C%20%5BChoice%28%22Short%20update%22%29%2C%20Choice%28%22Detailed%20update%22%29%2C%20Note%28%22Note%20for%20the%20agent%22%2C%20%22Send%20note%22%29%5D%29\"}"}

## Assistant

::hermes-openui{program="root%20%3D%20ReplyCard%28%22%F0%9F%8C%B1%20Maplewood%20Community%20Garden%20Launch%22%2C%20%22Opening%20Saturday%2C%20Dec%205.%2042%20beds%2C%20tool%20shed%2C%20rain%20collection%20%26%20pollinator%20meadow.%20Pick%20an%20update%20format.%22%2C%20%5BChoice%28%22Short%20update%22%29%2C%20Choice%28%22Detailed%20update%22%29%2C%20Note%28%22Note%20for%20the%20agent%22%2C%20%22Send%20note%22%29%5D%29"}

Pick **Short update**, **Detailed update**, or write a note (e.g. *"write it for Instagram"* or *"focus on volunteers"*) and hit **Send note** — I'll draft accordingly.

## User

OpenUI card response: {"card":"🌱 Maplewood Community Garden Launch","kind":"choice","label":"Short update"}

## Assistant

🌱 **Maplewood Community Garden — Short Update**

---

The wait is over! **Maplewood Community Garden opens this Saturday, December 5th at 10 AM.** After 18 months of hard work by our incredible volunteers and community supporters, 42 raised beds are ready for their first season. The site features a shared tool shed, a rainwater collection system, and a brand-new pollinator meadow along the east fence. Founding plot-holders will receive a welcome kit with seed packets and a trowel. Join us for the ribbon-cutting — refreshments courtesy of the Maplewood Bakers Collective. All are welcome! 🌿

---

*Ready to share on a newsletter, social media, or community board. Want a version tuned for a specific platform (e.g. Instagram, email, Nextdoor)?*

## User

Show another OpenUI card for the same fictional garden launch, with a short title in plain text (no emoji) and one short sentence. Use the same three controls. Leave all three available so I can send a note.

## Assistant

Here's the garden card — pick a format or add a note:

**Maplewood Community Garden** opens Saturday, December 5th with 42 beds, a tool shed, and a pollinator meadow. Reply with a format or steer the output with a note.

## Tool: openui_card

{"directive": "::hermes-openui{program=\"root%20%3D%20ReplyCard%28%22Maplewood%20Community%20Garden%20Launch%22%2C%20%22Opening%20Saturday%2C%20Dec%205%20%E2%80%94%2042%20beds%2C%20tool%20shed%2C%20and%20a%20pollinator%20meadow.%22%2C%20%5BChoice%28%22Short%20update%22%29%2C%20Choice%28%22Detailed%20update%22%29%2C%20Note%28%22Note%20for%20the%20agent%22%2C%20%22Send%20note%22%29%5D%29\"}"}

## Assistant

::hermes-openui{program="root%20%3D%20ReplyCard%28%22Maplewood%20Community%20Garden%20Launch%22%2C%20%22Opening%20Saturday%2C%20Dec%205%20%E2%80%94%2042%20beds%2C%20tool%20shed%2C%20and%20a%20pollinator%20meadow.%22%2C%20%5BChoice%28%22Short%20update%22%29%2C%20Choice%28%22Detailed%20update%22%29%2C%20Note%28%22Note%20for%20the%20agent%22%2C%20%22Send%20note%22%29%5D%29"}

Choose **Short update**, **Detailed update**, or write a note and hit **Send note**.

## User

OpenUI card response: {"card":"Maplewood Community Garden Launch","kind":"note","label":"Note for the agent","value":"Mention the pollinator meadow."}

## Assistant

🌱 **Maplewood Community Garden — Short Update** *(with your note: mention the pollinator meadow)*

---

The gates open this **Saturday, December 5th at 10 AM** — Maplewood Community Garden is ready for its first season! Forty-two raised beds await their founding plot-holders, who'll each receive a welcome kit with seed packets and a trowel. The site includes a shared tool shed and a rainwater collection system, and a highlight not to miss: the new **pollinator meadow** running along the east fence, planted to support local bees, butterflies, and native wildlife for years to come. Join us for the ribbon-cutting ceremony — refreshments provided by the Maplewood Bakers Collective. Everyone welcome! 🌿

---

*Want this adapted for a specific channel — email, Instagram, Nextdoor? Just say the word.*
