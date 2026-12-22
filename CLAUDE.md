# Instructions for every Claude Code chat on this repo

This is **Word Road**, app ID **A02** (temporary name; the ID never changes). It was split out of A01 "Catch Me If You Can" (`mjmpercussion-s/catch-me-if-you-can`).

Read HANDOFF.md first. Until Word Road has its own CHANGE_LIST.md, the plan lives in A01's CHANGE_LIST.md under "Long-term direction" and "WORD ROAD SPLIT PLAN".

## Chat naming rule (owner's rule, always follow)
- At the start of every chat, rename the chat (session title) to: `A02-<chat number> · <short description>`. The number goes up by 1 for each new chat; the latest is in the "Chat log" in HANDOFF.md.
- Add the new chat to the Chat log in HANDOFF.md and push.
- When a chat hands off, rename the OLD chat to `<its own ID> ✅ DONE → <new ID> · <old description>`.
- All app-building chats happen in Claude Code. Side chats only for ideas or research are not numbered.

## Prompts for the owner
- Whenever the owner asks about a prompt that was given more than a couple of messages ago, RESEND it in full.

## Test links (owner rule, 2026-12-22)
- A test link must open straight on the thing being tested. The owner should never have to play through 10-20 questions (or several tries) to reach it. Add a test shortcut (for example a `?place=CR` style link parameter, a ready-made start state, or a test page) and give the owner the exact link.
- Word Road has `?place=<ID>` (start the run in that place and show its arrival box; IDs in `PLACES`), `?streets=demo` (a side street every few seconds, cycling straight / away / toward), `?road=.45` and `?signs=old`. Combine with `&`.
