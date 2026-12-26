# AGENTS.md

- A gitignored `NOTES.md` may exist at the repo root. TODOs go there.
- At the start of a session, if `NOTES.md` is present:
  - Read it before you start work.
  - Remind the user it exists, and list its open TODOs in one or two lines.
- When you add, move, rename or remove a page (not a post), or change what a page holds, update "Site pages" in `app/api/chat/system-prompt.md`. The Zubin AI chat bot uses it to guide visitors. Posts need no change: the bot reads them from `app/posts.ts`.
