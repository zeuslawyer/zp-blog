"""Check imported Kajabi posts on a running copy of the site (e.g. `pnpm start`).

Usage: python check_site.py REPO_ROOT [BASE_URL]   (BASE_URL defaults to http://localhost:3000)
For every slug in kajabi-rip/manifest.json that has app/writing/<slug>/page.mdx:
  - /writing/<slug> returns 200,
  - every /images/... it references returns 200,
  - no word of kajabi-rip/<slug>/index.md is missing from the rendered page text,
  - the slug is not on /writing or in /sitemap.xml (drafts stay hidden).
Prints one line per problem and a summary. Exit code 1 if any problem.
"""
import collections, html, json, os, re, sys, urllib.request


def fetch_url(url):
    """GET url. Returns (status, body text)."""
    try:
        with urllib.request.urlopen(url, timeout=30) as r:
            return r.status, r.read().decode("utf-8", "replace")
    except urllib.error.HTTPError as e:
        return e.code, ""


def count_words(text):
    """Lower-case word counts, ignoring punctuation and URL noise."""
    text = text.replace("’", "'").replace("‘", "'")
    return collections.Counter(re.findall(r"[a-z0-9']+", text.lower()))


def main(repo, base):
    manifest = json.load(open(os.path.join(repo, "kajabi-rip", "manifest.json")))
    slugs = [m["slug"] for m in manifest if os.path.exists(os.path.join(repo, "app", "writing", m["slug"], "page.mdx"))]
    _, listing = fetch_url(base + "/writing")
    _, sitemap = fetch_url(base + "/sitemap.xml")
    problems = 0
    for slug in slugs:
        status, page = fetch_url(f"{base}/writing/{slug}")
        if status != 200:
            print(f"{slug}: page status {status}"); problems += 1; continue
        for src in sorted(set(re.findall(r'src="(/images/[^"]+)"', page))):
            s, _ = fetch_url(base + urllib.request.quote(html.unescape(src)))
            if s != 200:
                print(f"{slug}: image {s} {src}"); problems += 1
        main_html = re.search(r"<main.*?</main>", page, re.S).group(0)
        rendered = html.unescape(re.sub(r"<[^>]+>", " ", main_html))
        md = open(os.path.join(repo, "kajabi-rip", slug, "index.md")).read().split("\n---\n", 1)[1]
        md = re.sub(r"!\[[^\]]*\]\([^)]*\)", " ", md)  # image alt text is not visible text
        md = re.sub(r"\]\([^)]*\)", "] ", md)  # link targets are not visible text
        md = re.sub(r"(?m)^\s*\d+\.\s", " ", md)  # ordered-list numbers are drawn by <ol>, not text
        missing = count_words(md) - count_words(rendered)
        if missing:
            print(f"{slug}: words missing {dict(missing)}"); problems += 1
        if f"/writing/{slug}\"" in listing or f"/writing/{slug}<" in sitemap:
            print(f"{slug}: draft visible on /writing or sitemap"); problems += 1
    print(f"checked {len(slugs)} posts, {problems} problems")
    return problems


if __name__ == "__main__":
    sys.exit(1 if main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else "http://localhost:3000") else 0)
