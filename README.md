# zp-blog

Personal blog. Built on the [`next-mdx-blog`](https://github.com/leerob/next-mdx-blog) template.

- **Framework**: Next.js 16 (App Router, Turbopack)
- **Content**: MDX
- **Styling**: Tailwind CSS 4
- **Package manager**: pnpm
- **Deploy**: Vercel

## Run locally

Requires **Node.js 22+** and **pnpm**.

```bash
pnpm install      # first time only
pnpm dev          # start dev server with hot reload
```

Open **http://localhost:3000**. Edits to `.mdx` files hot-reload automatically.

On first `pnpm install` you may see a notice that build scripts for `sharp` / `@tailwindcss/oxide` were ignored. Not needed for dev. If you want them later: `pnpm approve-builds`.

## Other commands

```bash
pnpm build        # production build
pnpm start        # serve the production build (run pnpm build first)
pnpm format       # format code files with Biome (posts and other Markdown are excluded)
pnpm lint         # Biome lint + format check
pnpm eval         # compare models on the chat prompt (costs a little, see below)
```

## Writing a post

Posts are MDX files at `app/writing/<slug>/page.mdx`. The folder name is the URL — `app/writing/starting-new-roles/page.mdx` serves at `/writing/starting-new-roles`.

First add one entry to the `posts` array in `app/posts.ts`: slug, title, date, tags (`technical`, `career` or `philosophical`). The title lives only there.

Then the post starts with a `metadata` export, then the content:

```mdx
import { buildPostMetadata } from '../../site';

export const metadata = buildPostMetadata(
  'my-post-slug',
  'One-line summary for search results and link previews.'
);

# {metadata.title}

Your content in Markdown / MDX...
```

`buildPostMetadata` (in `app/site.ts`) reads the title and date from `app/posts.ts` and adds the canonical URL and the share tags. A slug that is not in `app/posts.ts` fails the build.

The sitemap, RSS feed (`/rss.xml`) and share image (`/og/<slug>`) all read `app/posts.ts`, so there is no other step.

### Images

Put image files in `public/images/` and reference them with a root-relative path. Since there's no `img` style override in `mdx-components.tsx`, use a JSX `<img>` with Tailwind classes so it sizes responsively:

```mdx
<img
  src="/images/my-image.jpg"
  alt="Describe the image"
  className="rounded-lg w-full h-auto my-2"
/>
```

## Zubin AI chat bubble

A chat bubble on every page answers questions about Zubin and his posts. It uses the Vercel AI SDK and Vercel AI Gateway.

To run it locally, create `.env.local` in the repo root with an [AI Gateway key](https://vercel.com/docs/ai-gateway/authentication-and-byok/api-keys):

```
AI_GATEWAY_API_KEY=your_key_here
```

On Vercel no key is needed: the project proves its identity to the Gateway with an OIDC token.

- **Change what it knows:** edit `app/api/chat/profile.md`. It gets the post list from `app/posts.ts`.
- **Change how it behaves:** edit `app/api/chat/system-prompt.md`, then run `pnpm eval`.
- **Change the model:** edit `DEFAULT_MODEL` in `app/api/chat/assistant.ts`.
- **Rate limit:** a Vercel Firewall rule on `/api/chat`, set in the Vercel dashboard.

`pnpm eval` runs [Promptfoo](https://www.promptfoo.dev) with the questions in `evals/tests.ts` and prints one column per model.

## Project layout

```
app/
  page.mdx                # homepage
  posts.ts                # hand-maintained index: slug, title, date, tags — powers /writing
  writing/
    page.tsx              # /writing — landing page, lists all posts from posts.ts
    <slug>/page.mdx        # individual posts
  layout.tsx              # site shell, fonts, footer links, site metadata
  globals.css             # Tailwind + base styles
  sitemap.ts              # lists every published post from posts.ts
  site.ts                 # domain (SITE_URL) and buildPostMetadata
  api/chat/               # chat endpoint, prompt and profile
  zubin-ai-bubble.tsx     # this blog's settings for the chat bubble
components/chat-bubble/   # reusable chat bubble; imports nothing from app/ or Next.js
evals/                    # Promptfoo config and questions
mdx-components.tsx        # how each Markdown element renders
public/images/            # static images
```

## Notes

- MDX uses the Rust compiler (`mdxRs`, GitHub-flavored Markdown). **remark/rehype plugins are not available** — see `next.config.ts`.
- `AGENTS.local.md` / `CLAUDE.local.md` hold local AI-agent notes and are gitignored.
- `NOTES.md` (gitignored) holds local notes and TODOs. Put TODOs there.
