"""Captures share images from a local server. Usage: python3 scripts/og.py http://127.0.0.1:8770"""
import re, sys
from playwright.sync_api import sync_playwright
base = sys.argv[1]
slugs = re.findall(r'\n    slug: "([^"]+)"', open("lib/portfolioData.ts").read())
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1200, "height": 630})
    for name, path in [("home", "/"), *[(s, f"/case-study/{s}") for s in slugs]]:
        pg.goto(base + path)
        pg.wait_for_timeout(1800)
        pg.add_style_tag(content="nav > div > div{visibility:hidden!important} main section:first-of-type a, main section:first-of-type h1 ~ p{visibility:hidden}")
        pg.wait_for_timeout(200)
        pg.screenshot(path=f"public/og/{name}.jpg", type="jpeg", quality=88)
    b.close()
