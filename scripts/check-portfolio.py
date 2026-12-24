"""Check the local production build with Python Playwright and Chromium.

Run npm run build, then npm run preview -- --host 127.0.0.1 --port 4191 --strictPort
in another terminal. Set AXE_JS to a local axe.min.js file for WCAG checks and
PREVIEWS to a directory to capture screenshots. No remote services are used.
"""
import json
import os
from pathlib import Path
from urllib.parse import urlsplit

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
BUILD = ROOT / "build"
ORIGIN = "http://127.0.0.1:4191"
CONFIG = json.loads((ROOT / "vercel.json").read_text())
HEADERS = {h["key"]: h["value"] for h in CONFIG["headers"][0]["headers"]}
PDF = "/Collin_Burleigh_Software_Engineer_Resume.pdf"
LEGACY = "/static/media/Collin_Burleigh_Software_Engineer_Resume.a1b2c3.pdf"
PAGES = ["/", "/project", "/project/sentinel-quote-builder", "/about", "/resume", "/privacy"]
errors = []
requested = set()


def local_only(route):
    request = route.request
    url = urlsplit(request.url)
    if not request.url.startswith(ORIGIN + "/") or request.method != "GET":
        errors.append(("unexpected request", url.hostname))
        return route.abort()
    requested.add(url.path)
    route.continue_()


def verify_viewer(page, opener, reduced):
    href = opener.get_attribute("href")
    opener.focus()
    expect(opener).to_be_focused()
    page.keyboard.press("Enter")
    dialog = page.get_by_role("dialog")
    expect(dialog).to_be_visible()
    close = dialog.get_by_role("button", name="Close")
    expect(close).to_be_focused()
    if reduced:
        assert dialog.evaluate("d => !d.getAnimations().length")
    original = dialog.get_by_role("link", name="Original image in a new tab")
    expect(original).to_have_attribute("href", href)
    page.keyboard.press("Shift+Tab")
    zoom = dialog.get_by_role("button", name="Zoom in")
    expect(zoom).to_be_focused()
    page.keyboard.press("Enter")
    expect(dialog.get_by_role("button", name="Fit image")).to_be_visible()
    view = dialog.get_by_role("region")
    page.wait_for_function("() => document.querySelector('dialog[open] img').naturalWidth > 0")
    assert view.evaluate("e=>e.scrollWidth>e.clientWidth")
    page.keyboard.press("Tab")
    page.keyboard.press("Tab")
    expect(view).to_be_focused()
    page.keyboard.press("Escape")
    expect(dialog).to_have_count(0)
    expect(opener).to_be_focused()
    page.keyboard.press("Enter")
    expect(dialog.get_by_role("button", name="Zoom in")).to_be_visible()
    close.click()
    expect(opener).to_be_focused()


def check(browser, width, height):
    reduced = width != 1280
    context = browser.new_context(viewport=dict(width=width, height=height), service_workers="block",
                                  device_scale_factor=2 if width == 640 else 1,
                                  reduced_motion="reduce" if reduced else "no-preference")
    context.route("**/*", local_only)
    page = context.new_page()
    page.set_default_timeout(5000)
    page.on("pageerror", lambda e: errors.append(str(e)[:130]))
    page.on("console", lambda m: errors.append(m.text[:140]) if m.type == "error" else None)
    for path in PAGES:
        print(width, path, flush=True)
        response = page.goto(ORIGIN + path)
        assert response.status == 200
        for key, expected in HEADERS.items():
            assert response.headers.get(key.lower()) == expected, key
        expect(page.locator("main h1")).to_be_visible()
        page.evaluate("document.fonts.ready")
        assert page.evaluate("document.fonts.check('600 20px \"IBM Plex Sans\"') && document.fonts.check('400 16px \"Source Sans 3\"')")
        if path == "/" and width < 768:
            toggle = page.get_by_role("button", name="Toggle navigation")
            toggle.click()
            expect(toggle).to_have_attribute("aria-expanded", "true")
            page.keyboard.press("Escape")
            expect(toggle).to_have_attribute("aria-expanded", "false")
            expect(toggle).to_be_focused()
        if path == "/resume":
            if width >= 768:
                expect(page.locator(".resume-frame canvas")).to_be_visible(timeout=12000)
                page.get_by_role("button", name="Read as text").click()
            expect(page.get_by_role("heading", name="Additional experience")).to_be_visible()
            assert "US Foods" in page.locator(".resume-text").inner_text()
            links = page.locator(".resume-actions a")
            assert links.count() == 2 and all(a.get_attribute("href") == PDF for a in links.all())
            for url in (PDF, LEGACY):
                assert page.evaluate("""async p=>{
                    const r=await fetch(p);
                    return r.headers.get('Content-Type').includes('application/pdf')
                      && (await r.text()).startsWith('%PDF-');
                }""",url)
            with page.expect_download() as result:
                page.locator("a[download]").click()
            assert result.value.path().read_bytes() == (BUILD / PDF[1:]).read_bytes()
        if path == "/project":
            assert page.locator(".work-image").count() == 4
            for opener in page.locator(".work-image").all():
                verify_viewer(page, opener, reduced)
        if path.endswith("quote-builder"):
            controls = page.locator(".sentinel-gallery__controls button")
            assert controls.count() == 10
            for button in controls.all():
                button.click()
                expect(button).to_have_attribute("aria-pressed", "true")
                opener = page.get_by_role("link", name="Open full " + button.inner_text() + " screenshot")
                expect(opener).to_be_visible()
                if width in (320,1280):
                    verify_viewer(page, opener, reduced)
        assert not page.locator('a[href^="tel:"]').count()
        assert not page.locator("img:not([alt])").count()
        for img in page.locator("img:not(dialog img)").all():
            img.scroll_into_view_if_needed()
            page.wait_for_function("e => e.naturalWidth > 0", arg=img.element_handle())
        for a in page.locator('a[target="_blank"]').all():
            assert 'noreferrer' in (a.get_attribute("rel") or ''), a.get_attribute("href")
        overflow = page.evaluate("document.documentElement.scrollWidth - innerWidth")
        if overflow > 1:
            errors.append((width, path, "overflow", overflow))
        if os.getenv("PREVIEWS"):
            page.evaluate("window.scrollTo({top:0,behavior:'instant'})")
            page.screenshot(path=str(Path(os.environ["PREVIEWS"]) / f"{width}-{path.split('/')[-1] or 'home'}.png"))
        if os.getenv("AXE_JS") and width in (320,1280):
            page.evaluate(Path(os.environ['AXE_JS']).read_text() + '\n;void 0')
            violations = page.evaluate("""async()=> (await axe.run(document, {runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>[v.id,v.nodes.map(n=>n.target.join(' ')).slice(0,6)])""")
            if violations:
                errors.append((width,path,violations))
    page.goto(ORIGIN + "/")
    page.keyboard.press("Tab")
    expect(page.locator(".skip-link")).to_be_focused()
    page.keyboard.press("Enter")
    expect(page.locator("main")).to_be_focused()
    page.get_by_role("link", name="Privacy & site use").click()
    expect(page.get_by_role("heading",name="Privacy & site use")).to_be_visible()
    expect(page.locator("main")).to_be_focused()
    assert page.get_by_role("link", name="Email Collin").get_attribute("href") == "mailto:me@collinburleigh.com"
    assert not context.cookies() and page.evaluate("localStorage.length+sessionStorage.length===0")
    if width < 768:
        toggle.click()
        expect(toggle).to_have_attribute("aria-expanded", "true")
    page.get_by_role("navigation").get_by_role("link", name="Projects").click()
    expect(page.get_by_role("heading", name="Selected projects")).to_be_visible()
    expect(page.locator("main")).to_be_focused()
    if width < 768:
        expect(toggle).to_have_attribute("aria-expanded", "false")
    page.goto(ORIGIN + "/project#project-autosortpro")
    expect(page.locator("#project-autosortpro")).to_be_focused()
    page.add_init_script("HTMLDialogElement.prototype.showModal = undefined")
    page.goto(ORIGIN + "/project")
    page.locator(".work-image").first.click()
    page.wait_for_url("**/project-previews/m2-receiving-demo.jpg")
    context.close()
    print("Checked", width, height, "issues", errors[:5], flush=True)


if __name__ == "__main__":
    assert CONFIG["rewrites"] == [
        {"source":"/static/media/Collin_Burleigh_Software_Engineer_Resume.:hash.pdf","destination":PDF},
        {"source":"/(.*)","destination":"/index.html"}]
    assert "frame-ancestors 'none'" in HEADERS["Content-Security-Policy"]
    assert HEADERS["Referrer-Policy"] == "no-referrer"
    assert (ROOT / "src/Assets" / PDF[1:]).read_bytes() == (BUILD / PDF[1:]).read_bytes()
    for file in BUILD.rglob("*"):
        assert not file.is_symlink() and file.suffix.lower() not in (".map",".key",".pem",".db",".py",".sql",".bak")
        assert not file.name.startswith(".env") and ".git" not in file.parts
    with sync_playwright() as pw:
        browser = pw.chromium.launch(args=["--disable-background-networking","--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1"])
        for size in [(320,720),(1280,880),(640,400),(768,1024),(390,844)]:
            check(browser,*size)
        plain = browser.new_context(java_script_enabled=False, service_workers="block")
        plain.route("**/*", local_only)
        page = plain.new_page()
        page.goto(ORIGIN + "/resume")
        expect(page.get_by_role("link", name="Open my résumé (PDF)")).to_have_attribute("href", PDF)
        expect(page.get_by_role("link", name="Email Collin")).to_have_attribute("href", "mailto:me@collinburleigh.com")
        plain.close()
        browser.close()
    assert len([p for p in requested if p.endswith(".woff2")]) == 2
    assert not errors, errors
    print("PASS all routes, PDF links and preview, screenshots, fallback, keyboard, zoom, reduced motion and network isolation")
