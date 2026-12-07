"""Re-capture the real app screens used on the website.

Source: the app prototype in the app repo, docs/reference/tcmlearn_prototype.html
(the visual source of truth). It loads three.js and ionicons from jsDelivr and
fonts from Google Fonts; this script serves them from local npm packages so it
also works offline or behind a proxy.

Setup (once):
  pip install playwright pillow && playwright install chromium
  mkdir -p /tmp/npmthree && cd /tmp/npmthree && npm init -y && \
    npm i three@0.166.1 ionicons@7.4.0 @fontsource/source-serif-4 @fontsource/noto-serif-sc

Run:
  python capture-app-screens.py /path/to/tcmlearn/docs/reference/tcmlearn_prototype.html out/

Output: raw PNGs of the #device frame (phone tabs, phone atlas views, VC17 point
sheet). Post-processing used for the site: crop to the black frame bbox, round the
corners with radius 50 CSS px (phone), scale to 2x, save as WebP q88. The 3D body
needs ~40 s to load under software WebGL; keep the waits.
"""
import asyncio, os, sys
from playwright.async_api import async_playwright

PROTO = os.path.abspath(sys.argv[1])
OUT = sys.argv[2] if len(sys.argv) > 2 else "out"
NM = "/tmp/npmthree/node_modules/"
URL = "file://" + PROTO
os.makedirs(OUT, exist_ok=True)

def fonts_css():
    path = "/tmp/fonts.css"
    if not os.path.exists(path):
        parts = []
        for pkg, ws in [("source-serif-4", [500, 600, 700]), ("noto-serif-sc", [500, 700])]:
            for w in ws:
                css = open(f"{NM}@fontsource/{pkg}/{w}.css").read()
                parts.append(css.replace("url(./files/", f"url(file://{NM}@fontsource/{pkg}/files/"))
        open(path, "w").write("\n".join(parts))
    return path

async def route(r):
    u = r.request.url
    if "npm/three@0.166.1/" in u:
        await r.fulfill(path=NM + "three/" + u.split("three@0.166.1/")[1], headers={"content-type": "application/javascript"})
    elif "npm/ionicons@7.4.0/" in u:
        p = NM + "ionicons/" + u.split("ionicons@7.4.0/")[1]
        ct = "image/svg+xml" if p.endswith(".svg") else "application/javascript"
        try:
            await r.fulfill(path=p, headers={"content-type": ct, "access-control-allow-origin": "*"})
        except Exception:
            await r.abort()
    elif "fonts.googleapis.com" in u:
        await r.fulfill(path=fonts_css(), headers={"content-type": "text/css"})
    else:
        await r.abort()

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=["--use-angle=swiftshader", "--enable-unsafe-swiftshader",
                                          "--ignore-gpu-blocklist", "--allow-file-access-from-files"])
        pg = await b.new_page(viewport={"width": 1400, "height": 1000}, device_scale_factor=3)
        await pg.route(lambda u: u.startswith("http"), route)
        dev = pg.locator("#device")

        # Phone tabs
        for tab in ["inicio", "manual", "atlas", "practica", "repaso"]:
            await pg.goto(URL + "#" + tab, timeout=120000)
            await pg.wait_for_timeout(40000 if tab == "atlas" else 5000)
            await dev.screenshot(path=f"{OUT}/phone-{tab}.png")

        # Phone atlas views + point sheet
        async def mode(m):
            await pg.click("#atlas-view-btn"); await pg.wait_for_timeout(1200)
            await pg.click(f'#atlas-view-menu-card .op[data-mode="{m}"]'); await pg.wait_for_timeout(1200)
            try:
                await pg.click("#atlas-view-menu .backdrop", timeout=2000)
            except Exception:
                pass
            await pg.wait_for_timeout(40000)

        await pg.goto(URL + "#atlas", timeout=120000); await pg.wait_for_timeout(45000)
        await dev.screenshot(path=f"{OUT}/phone-atlas-liso-m.png")
        await pg.evaluate("Atlas.select('VC17')"); await pg.wait_for_timeout(3000)
        await pg.locator("#point-sheet").screenshot(path=f"{OUT}/phone-sheet-vc17.png")
        await pg.evaluate("Atlas.clearSelection()"); await pg.wait_for_timeout(2000)
        await mode("xray"); await dev.screenshot(path=f"{OUT}/phone-atlas-xray-m.png")
        await mode("organs"); await dev.screenshot(path=f"{OUT}/phone-atlas-organs-m.png")
        await pg.click('#atlas-sex span[data-v="f"]'); await pg.wait_for_timeout(45000)
        await dev.screenshot(path=f"{OUT}/phone-atlas-organs-f.png")
        await mode("xray"); await dev.screenshot(path=f"{OUT}/phone-atlas-xray-f.png")
        await mode("solid"); await dev.screenshot(path=f"{OUT}/phone-atlas-liso-f.png")
        await b.close()

asyncio.run(main())
