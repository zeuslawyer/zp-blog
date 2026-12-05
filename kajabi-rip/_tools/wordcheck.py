"""For each post, list source words missing from index.md (multiset diff)."""
import sys, glob, os, re, collections
from bs4 import BeautifulSoup
raw, out = sys.argv[1], sys.argv[2]
norm = lambda s: re.findall(r"[a-z0-9']+", s.lower().replace("’", "'"))
bad = 0
for f in sorted(glob.glob(raw + "/posts/*.html")):
    slug = os.path.basename(f)[:-5]
    b = BeautifulSoup(open(f).read(), "html.parser").select_one(".newsletter-post-body__content .focus-writer-content")
    for t in b.select("script, style, link, turbo-frame, .newsletter-subscriber-break, table.focuswriter-youtubeembed, table.focuswriter-linkembed"):
        t.decompose()
    src = collections.Counter(norm(b.get_text(" ")))
    md = open(f"{out}/{slug}/index.md").read().split("\n---\n", 1)[1]
    md = re.sub(r"\]\([^)]*\)", "] ", md)
    missing = src - collections.Counter(norm(md))
    if missing:
        bad += 1; print(slug, dict(missing))
print("posts with missing words:", bad)
