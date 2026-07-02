# zp-blog

Personal blog. Built on the [`next-mdx-blog`](https://github.com/leerob/next-mdx-blog) template.

- **Framework**: Next.js 16 (App Router, Turbopack)
- **Content**: MDX
- **Styling**: Tailwind CSS 4
- **Package manager**: pnpm
- **Deploy**: Vercel

## Run locally

Requires **Node.js 18.17+** and **pnpm**.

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
pnpm delete       # remove all posts under app/n  (destructive — clears app/n)
```

## Writing a post

Posts are MDX files at `app/n/<slug>/page.mdx`. The folder name is the URL — `app/n/starting-new-roles/page.mdx` serves at `/n/starting-new-roles`.

Each post starts with a `metadata` export, then the content:

```mdx
export const metadata = {
  title: 'My Post Title',
  description: 'One-line summary for SEO and previews.',
  alternates: { canonical: '/n/my-post-slug' },
};

# My Post Title

Your content in Markdown / MDX...
```

Then link it from the homepage list in `app/page.mdx`.

The sitemap (`app/sitemap.ts`) picks up new posts automatically — no manual step.

### Images

Put image files in `public/images/` and reference them with a root-relative path. Since there's no `img` style override in `mdx-components.tsx`, use a JSX `<img>` with Tailwind classes so it sizes responsively:

```mdx
<img
  src="/images/my-image.jpg"
  alt="Describe the image"
  className="rounded-lg w-full h-auto my-2"
/>
```

## Project layout

```
app/
  page.mdx          # homepage + list of posts
  layout.tsx        # site shell, fonts, footer links, site metadata
  globals.css       # Tailwind + base styles
  sitemap.ts        # auto-discovers posts under app/n
  n/<slug>/page.mdx # individual posts
mdx-components.tsx  # how each Markdown element renders
public/images/      # static images
```

## Notes

- MDX uses the Rust compiler (`mdxRs`, GitHub-flavored Markdown). **remark/rehype plugins are not available** — see `next.config.ts`.
- Postgres-backed redirects are optional and off unless `POSTGRES_URL` is set.
- `AGENTS.local.md` / `CLAUDE.local.md` hold local AI-agent notes and are gitignored.
