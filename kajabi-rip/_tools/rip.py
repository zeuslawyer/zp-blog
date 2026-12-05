"""Turn saved Kajabi newsletter pages into a folder of Markdown posts with local images.

Usage: python rip.py RAW_DIR OUT_DIR
  RAW_DIR: holds list*.html (the newsletter index pages) and posts/<slug>.html.
  OUT_DIR: gets one folder per post slug: index.md, content.html, images/.
Each post also gets meta.json (fields match app/posts.ts plus source details).
Writes OUT_DIR/index.md (all posts, newest first) and OUT_DIR/manifest.json.
Downloads every image in a post body over the network.
Rewrites links on the dead domain matchfitmastery.com to matchfitmastery.mykajabi.com.
"""
from datetime import datetime
import glob, hashlib, json, os, re, sys, urllib.request
from urllib.parse import parse_qs, urlparse
from bs4 import BeautifulSoup
from markdownify import markdownify

NEW_HOST = "https://matchfitmastery.mykajabi.com"
OLD_HOST_RE = re.compile(r"https?://(www\.)?matchfitmastery\.com", re.I)
BASE = NEW_HOST + "/newsletters/career-change-to-tech"
DEFAULT_AUTHOR = "Zubin Pratap"  # some posts show no byline; every post with one is by him


def rewrite_dead_domain(url):
    """Point a matchfitmastery.com URL at the mykajabi host; make site-relative paths absolute."""
    if url.startswith("https://www.google.com/url?"):  # Google Docs paste wrapper
        url = parse_qs(urlparse(url).query).get("q", [url])[0]
    url = OLD_HOST_RE.sub(NEW_HOST, url)
    return NEW_HOST + url if url.startswith("/") else url


def read_listing_cards(raw):
    """Return {slug: {thumbnail, excerpt}} from the newsletter index pages."""
    cards = {}
    for f in sorted(glob.glob(f"{raw}/list*.html")):
        for card in BeautifulSoup(open(f).read(), "html.parser").select(".newsletter-listing"):
            a = card.select_one("a.newsletter-listing__title")
            img = card.select_one(".newsletter-listing__media img")
            ex = card.select_one(".newsletter-listing__content")
            cards[a["href"].rstrip("/").split("/")[-1]] = {
                "thumbnail": img["src"] if img else None,
                "excerpt": " ".join(ex.get_text().split()) if ex else "",
            }
    return cards


def download_image(url, folder):
    """Save url into folder (skip if present). Returns the file name, or None on failure."""
    path = urlparse(url).path
    ext = os.path.splitext(path)[1].lower() or ".jpg"
    name = hashlib.sha1(url.encode()).hexdigest()[:10] + "-" + re.sub(r"[^\w.-]", "_", os.path.basename(path))[-60:]
    if not name.lower().endswith(ext):
        name += ext
    dest = os.path.join(folder, name)
    if not os.path.exists(dest):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
            data = urllib.request.urlopen(req, timeout=60).read()
        except Exception as e:
            print("  IMG FAIL", url, e)
            return None
        os.makedirs(folder, exist_ok=True)
        open(dest, "wb").write(data)
    return name


def replace_embeds_with_plain_html(body, soup):
    """Kajabi stores YouTube/link embeds as layout tables; swap each for a thumbnail + link paragraph."""
    for t in body.select("table.focuswriter-youtubeembed, table.focuswriter-linkembed"):
        url = t.get("data-focuswriter-youtubeembed") or t.get("data-focuswriter-linkembed")
        img = t.select_one("img.focuswriter-youtubeembed__thumbnail-image, img.focuswriter-linkembed__image")
        title = ((img.get("title") if img else "") or "").strip()
        lt = t.select_one(".focuswriter-linkembed__title")
        if lt:
            title = lt.get_text(strip=True)
        desc = t.select_one(".focuswriter-linkembed__description")
        p = soup.new_tag("p")
        if not url or url == "true":  # empty placeholder embed, never filled in by the author
            t.replace_with(soup.new_string(""))
            continue
        is_video = re.search(r"youtube\.com|youtu\.be", url)
        if is_video and len(title) < 12:  # Kajabi sometimes stores an empty or cut-off title
            title = fetch_youtube_title(url) or title
        label = "Video" if is_video else "Link"
        if img:
            a_img = soup.new_tag("a", href=url)
            a_img.append(soup.new_tag("img", src=img["src"], alt=title or label))
            p.append(a_img)
            p.append(soup.new_tag("br"))
        a = soup.new_tag("a", href=url)
        a.string = f"▶ {label}: {title}" if title else f"▶ {label}"
        p.append(a)
        if desc and desc.get_text(strip=True):
            p.append(soup.new_tag("br"))
            em = soup.new_tag("em")
            em.string = desc.get_text(" ", strip=True)
            p.append(em)
        t.replace_with(p)


def fetch_youtube_title(url):
    """Ask YouTube's public oEmbed endpoint for a video's title. Returns None on any failure."""
    try:
        q = urllib.request.quote(url, safe="")
        with urllib.request.urlopen(f"https://www.youtube.com/oembed?format=json&url={q}", timeout=30) as r:
            return json.load(r)["title"]
    except Exception:
        return None


def clean_kajabi_html(body, soup):
    """Fix editor quirks that markdownify turns into broken Markdown.
    - &nbsp; becomes a normal space.
    - Empty spacer headings are removed.
    - Whitespace-only inline tags (<em> </em>) become a plain space, so words do not merge.
    - Leading/trailing spaces inside <a>/<strong>/<em> move outside the tag.
    - <br> at the end of an inline tag moves after it, so the line break survives.
    - A list placed directly inside a list moves into the previous <li> (a proper sub-list)."""
    for s in body.find_all(string=lambda s: "\xa0" in s):
        s.replace_with(str(s).replace("\xa0", " "))
    for h in body.find_all(re.compile(r"^h[1-6]$")):
        if not h.get_text(strip=True) and not h.find("img"):
            h.decompose()
    inline = ["a", "strong", "b", "em", "i", "u", "span"]
    for t in body.find_all(inline):
        if not t.get_text(strip=True) and not t.find(["img", "br"]):
            t.replace_with(soup.new_string(" " if t.get_text() else ""))
    for t in reversed(body.find_all(inline)):  # innermost first, so spaces bubble all the way out
        while t.contents and isinstance(t.contents[-1], str) and str(t.contents[-1]) != str(t.contents[-1]).rstrip():
            last = t.contents[-1]
            stripped = str(last).rstrip()
            last.replace_with(stripped) if stripped else last.extract()
            t.insert_after(soup.new_string(" "))
        while t.contents and isinstance(t.contents[0], str) and str(t.contents[0]) != str(t.contents[0]).lstrip():
            first = t.contents[0]
            stripped = str(first).lstrip()
            first.replace_with(stripped) if stripped else first.extract()
            t.insert_before(soup.new_string(" "))
        while t.contents and getattr(t.contents[-1], "name", None) == "br":
            t.insert_after(t.contents[-1].extract())
    for lst in body.find_all(["ul", "ol"]):
        prev = lst.find_previous_sibling()
        if lst.parent and lst.parent.name in ("ul", "ol") and prev is not None and prev.name == "li":
            prev.append(lst.extract())


def convert_post(slug, raw, out, card):
    """Write OUT/slug/{index.md,content.html,images/} for one post. Returns its manifest entry."""
    soup = BeautifulSoup(open(f"{raw}/posts/{slug}.html").read(), "html.parser")
    title = " ".join(soup.select_one(".newsletter-post-body__title").get_text().split())
    byline = soup.select_one(".newsletter-post-body__authors")
    author = " ".join(byline.get_text().split()).removeprefix("by ").strip() if byline else ""
    author = author or DEFAULT_AUTHOR
    date = soup.select_one(".newsletter-post-body__date").get_text(strip=True)
    body = soup.select_one(".newsletter-post-body__content .focus-writer-content")

    paywall = body.select_one(".newsletter-subscriber-break")
    if paywall:
        paywall.replace_with(soup.new_string("PAYWALLMARKER"))
    for t in body.select("script, style, link, turbo-frame"):
        t.decompose()
    folder = os.path.join(out, slug)
    os.makedirs(folder, exist_ok=True)
    open(os.path.join(folder, "content.html"), "w").write(str(body))  # untouched original body, for reference
    placeholders = len(body.select('table.focuswriter-youtubeembed[data-focuswriter-youtubeembed="true"]'))
    replace_embeds_with_plain_html(body, soup)
    clean_kajabi_html(body, soup)

    images, links = [], []
    for img in body.find_all("img"):
        src = rewrite_dead_domain(img.get("src", ""))
        name = download_image(src, os.path.join(folder, "images"))
        images.append({"src": src, "file": name and f"images/{name}", "alt": img.get("alt", "")})
        img["src"] = f"images/{name}" if name else src
    for a in body.find_all("a", href=True):
        a["href"] = rewrite_dead_domain(a["href"])
        links.append(a["href"])
    for text in body.find_all(string=OLD_HOST_RE):
        text.replace_with(rewrite_dead_domain(str(text)))

    thumb = None
    if card.get("thumbnail"):
        n = download_image(card["thumbnail"], os.path.join(folder, "images"))
        thumb = n and f"images/{n}"
    if not thumb and images:  # no listing thumbnail: use the first body image
        thumb = images[0]["file"]

    md = markdownify(str(body), heading_style="ATX", bullets="-")
    md = re.sub(r"\n[ \t]+(?=\n)", "\n", md)  # whitespace-only lines
    md = re.sub(r"\n{3,}", "\n\n", md).strip()
    truncated = "PAYWALLMARKER" in md
    md = md.replace("PAYWALLMARKER", "> **[TRUNCATED: the rest of this post is behind Kajabi's subscriber wall and was not in the public page.]**")

    url = f"{BASE}/posts/{slug}"
    iso = datetime.strptime(date, "%b %d, %Y").strftime("%Y-%m-%d")
    front = {"title": title, "slug": slug, "date": iso, "author": author,
             "url": url, "old_url": f"https://www.matchfitmastery.com/newsletters/career-change-to-tech/posts/{slug}",
             "thumbnail": thumb, "description": card.get("excerpt", ""), "tags": [], "truncated": truncated,
             "empty_video_placeholders_dropped": placeholders}
    fm = "\n".join(f"{k}: {json.dumps(v, ensure_ascii=False)}" for k, v in front.items())
    json.dump({**front, "images": images}, open(os.path.join(folder, "meta.json"), "w"), indent=2, ensure_ascii=False)
    open(os.path.join(folder, "index.md"), "w").write(f"---\n{fm}\n---\n\n# {title}\n\n{md}\n")
    return {**front, "images": images, "links": sorted(set(links))}


def main(raw, out):
    cards = read_listing_cards(raw)
    entries = []
    for f in sorted(glob.glob(f"{raw}/posts/*.html")):
        slug = os.path.basename(f)[:-5]
        print(slug)
        entries.append(convert_post(slug, raw, out, cards.get(slug, {})))
    entries.sort(key=lambda e: e["date"], reverse=True)
    json.dump(entries, open(os.path.join(out, "manifest.json"), "w"), indent=2, ensure_ascii=False)
    rows = [f"- {e['date']} — [{e['title']}]({e['slug']}/index.md){' *(truncated: paywalled)*' if e['truncated'] else ''}" for e in entries]
    open(os.path.join(out, "index.md"), "w").write(
        f"# Career Change to Tech newsletter (Kajabi rip)\n\nSource: {BASE}\n\n{len(entries)} posts.\n\n" + "\n".join(rows) + "\n")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
