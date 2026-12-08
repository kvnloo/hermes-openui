---
name: reply-card
description: Use when the user asks for an interactive OpenUI card.
---

Lead with a complete plain-text answer, including the choices and how to reply in text. Never put essential information only inside the card. If this is a messaging or terminal session, use only the plain answer.

For Desktop, use `openui_card` with an OpenUI Lang program. Use only `ReplyCard(title, body, actions)`, `Choice(label)`, and `Note(label, submitLabel)`. Keep the body to one short sentence (maximum 256 characters), the title to 80 characters, and each label to 48 characters. Put details in the plain answer. Use at most four actions, with at most one note. Use one `root` declaration and double-quoted JSON strings. Do not use URLs, code, variables, or state. Ask for feedback or a conversational follow-up, never credentials or approvals.

```
root = ReplyCard("Choose a launch update", "Pick a format, or add a note about what to cover.", [Choice("Short update"), Choice("Detailed update"), Note("Note for the agent", "Send note")])
```

Copy the tool's directive exactly, alone in the final paragraph, without a code fence. If the tool refuses the program, keep the plain answer. When the user responds, use the chosen label or their typed note to answer. The card does not approve actions, change settings, or send to an outside service.
