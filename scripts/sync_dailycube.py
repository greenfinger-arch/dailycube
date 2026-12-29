import html
import json
import re
from datetime import date
from pathlib import Path

BASE_URL = "https://dailycube.kr"
ROOT = Path(".")
APPS_PATH = ROOT / "apps.json"
INDEX_PATH = ROOT / "index.html"
SITEMAP_PATH = ROOT / "sitemap.xml"

START_MARKER = "<!-- STATIC_CARDS_START -->"
END_MARKER = "<!-- STATIC_CARDS_END -->"


def norm_path(raw: str) -> str:
    p = (raw or "").strip()
    if not p:
        return ""
    return p if p.startswith("/") else "/" + p


def main() -> None:
    apps = json.loads(APPS_PATH.read_text(encoding="utf-8"))
    if not isinstance(apps, list):
        raise SystemExit("ERROR: apps.json must be a JSON array.")

    cards = []
    urls = [("/", "1.0")]

    for app in apps:
        path = norm_path(app.get("path", ""))
        if not path:
            continue
        title = html.escape(str(app.get("title", "")).strip())
        desc = html.escape(str(app.get("description", "")).strip())
        cat = html.escape(str(app.get("categoryLabel", "")).strip())
        emoji = html.escape(str(app.get("emoji") or "✨").strip())
        href = html.escape(path)

        cards.append(
            f'  <article class="app-card-static"><a href="{href}">'
            f'<span>{cat}</span><h3>{emoji} {title}</h3><p>{desc}</p></a></article>'
        )
        urls.append((path, "0.9"))

    index_src = INDEX_PATH.read_text(encoding="utf-8")
    s_idx = index_src.find(START_MARKER)
    e_idx = index_src.find(END_MARKER)
    if s_idx == -1 or e_idx == -1 or e_idx < s_idx:
        raise SystemExit("ERROR: index.html에 STATIC_APPS_START / END 마커가 없습니다.")

    cards_block = "\n" + "\n".join(cards) + "\n"
    new_index = index_src[: s_idx + len(START_MARKER)] + cards_block + index_src[e_idx:]
    INDEX_PATH.write_text(new_index, encoding="utf-8")

    today = date.today().isoformat()
    prev_lastmod = {}
    if SITEMAP_PATH.exists():
        xml_src = SITEMAP_PATH.read_text(encoding="utf-8")
        for loc, lastmod in re.findall(r"<loc>(.*?)</loc>\s*<lastmod>(.*?)</lastmod>", xml_src):
            prev_lastmod[loc.strip()] = lastmod.strip()

    xml_lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ]
    for path, prio in urls:
        loc = f"{BASE_URL}{path}"
        lastmod = prev_lastmod.get(loc, today)
        xml_lines.append(
            f"  <url><loc>{html.escape(loc)}</loc><lastmod>{lastmod}</lastmod><priority>{prio}</priority></url>"
        )
    xml_lines.append("</urlset>")
    SITEMAP_PATH.write_text("\n".join(xml_lines) + "\n", encoding="utf-8")

    print(f"OK: {len(cards)} cards -> index.html, {len(urls)} URLs -> sitemap.xml")


if __name__ == "__main__":
    main()