"""Lists English sentences left on the Korean pages, and unused entries in _data/ko.yml.
Usage: python3 _tools/check_korean.py <built site folder>"""
import glob, html, json, re, sys

site = sys.argv[1]
english = html.unescape("".join(open(f).read() for f in glob.glob(site + "/**/*.html", recursive=True) if "/ko/" not in f))
left = set()
for f in glob.glob(site + "/ko/**/*.html", recursive=True):
    s = re.sub(r"(?s)<(script|style)\b.*?</\1>", "", open(f).read())
    s = re.sub(r"</?(a|strong|em|i|b|span)\b[^>]*>", "", s)
    texts = re.findall(r">([^<>]+)<", s) + re.findall(r' (?:aria-label|alt|title|content)="([^"]*)"', s)
    left |= {html.unescape(t).strip() for t in texts if re.search(r"[A-Za-z]{3}", t) and not re.search("[가-힣]", t)}
print("Text without Korean (names, paper titles and tools are fine):")
print("\n".join("  " + t for t in sorted(left)))
unused = [e for e in map(json.loads, re.findall(r"^- en: (.*)$", open("_data/ko.yml").read(), re.M)) if html.unescape(e) not in english]
print("Unused entries (their English sentence has changed):", *unused or ["none"], sep="\n  ")
sys.exit(bool(unused))
