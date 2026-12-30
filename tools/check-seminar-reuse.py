"""Check seminar task reuse on the frozen 30 December edition, from the repo root."""
import argparse
import json
import os
from playwright.sync_api import sync_playwright
from audit_ar29 import BASE, HERE, require, register


def rows(stem):
    return [json.loads(line) for line in (HERE / "audit" / (stem + ".jsonl")).read_text().splitlines()]


def serve(r):
    url = r.request.url.split("?")[0]
    path = (HERE / (url[len(BASE):] or "index.html")).resolve()
    if url.startswith(BASE) and HERE in path.parents and path.is_file():
        r.fulfill(path=path)
    else:
        r.abort()


def read(page, route):
    page.evaluate("r=>location.hash=r", route)
    page.wait_for_function("r=>window.previous===r.split('/')[0] && document.querySelector('main h1')", arg=route)
    if route[0] in "at":
        page.locator("main .passage").first.wait_for()
    return page.evaluate("""()=>{
      const sel='.methodReading,.sourcePractice,.evidenceSeminar'
      return [...document.querySelectorAll('main a[href]')].filter(a=>
        /^https?:/.test(a.protocol)&&a.origin!==location.origin&&a.closest(sel)
      ).map(a=>[a.textContent.trim(),a.href,
        a.closest(sel).textContent.trim().split(/\\s+/).join(' ')])
    }""")


def verify(page, release=False):
    page.goto(BASE + "#course", wait_until="domcontentloaded")
    page.evaluate("async()=>{await StudyText.all(); await ChapterText.all()}")
    records = rows("weekly-seminars-30")
    lessons = rows("course-map")
    require(len(lessons) == 24 and len(records) == 44, "coverage")
    if release:
        extra = json.loads((HERE / 'audit' / 'reading-additions-1231.json').read_text())['seminar']
        records.insert(extra['position'] - 1, extra)
        # Recompute positions locally. Never change the frozen 44 records on disk.
        for index, row in enumerate(records, 1):
            row['position'] = index
    originals = {}
    count = 0
    copies = []
    for lesson in lessons:
        w = lesson["week"]
        route = f"course/{w}"
        links = read(page, route)
        require(page.locator("main h1").first.text_content().strip() == lesson["title"], route)
        for label, url, text in links:
            count += 1
            r = records[count - 1]
            require([r[k] for k in ("position", "week", "route", "lesson", "pair", "label", "url")] ==
                    [count, w, route, lesson["title"], lesson["pair"], label, url], f"record {count}")
            require(all(r[k].strip() for k in ("task", "locator", "finding", "limit", "via")), label)
            originals.setdefault((label, url, text), []).append(count)
        routes = dict.fromkeys(lesson["pair"] + lesson["readings"] + lesson["set_reading"])
        for route in routes:
            for label, url, text in read(page, route):
                copies.append((w, route, label, url, text))
    require(count == len(records) and len(copies) == 47 + int(release), "missing seminar placements")
    for w, route, label, url, text in copies:
        matches = originals.get((label, url, text), [])
        require(matches, f"Different teaching text: {w}, {route}, {label}")
        print(w, route, ",".join(map(str, matches)))
    print(f"{count} weekly placements plus {len(copies)} copies. No additional evidence inferred from a copy.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument('--release-1231', action='store_true', help='Include Villani and its copy on 30_7.')
    args = parser.parse_args()
    register()
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM"))
        page = browser.new_page(service_workers="block")
        page.set_default_timeout(10000)
        page.route("**/*", serve)
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        verify(page, args.release_1231)
        browser.close()
        require(not errors, str(errors))
