"""Check the 30 December Package 8 evidence crosswalk. No scholarly verdicts."""
from collections import Counter
import json
import os
from pathlib import Path
from urllib.parse import urldefrag

from playwright.sync_api import sync_playwright

from audit_ar29 import BASE, HERE, register, require


def rows(name):
    return [json.loads(s) for s in (HERE / "audit" / (name + ".jsonl")).read_text().splitlines()]


def key(url):
    return urldefrag(url).url


def check(page):
    lessons = rows("course-map")
    require([l["week"] for l in lessons] == list(range(1, 25)), "map order")
    records = rows("assigned-passages-30")
    assignments = {(l["week"], r) for l in lessons for r in l["readings"] + l["set_reading"]}
    require(len(assignments) == 97 and Counter((r["week"], r["route"]) for r in records)
            == Counter(assignments), "unmatched or duplicated assignment")
    old = Counter((r["week"], r["url"]) for r in rows("lesson-exceptions") if r["decision"] == "narrower")
    follow = rows("lesson-followup")
    require(len(old) == 16 and Counter((r["week"], r["original"]) for r in follow) == old,
            "changed exception URL, fragment or week")
    for r in follow:
        lesson = lessons[r["week"] - 1]
        require((r["route"], r["lesson"], r["pair"], r["set"], r["seminar"]) ==
                ("course/" + str(r["week"]), lesson["title"], lesson["pair"],
                 lesson["set_reading"], lesson["readings"]), "exception context")
    access = {r["url"]: r for r in rows("reading-access")}
    page.goto(BASE + "#course", wait_until="domcontentloaded")
    page.evaluate("async()=>{await StudyText.all(); await ChapterText.all()}")
    links = page.evaluate("""ids=>Object.fromEntries(ids.map(id=>[id,
      Object.fromEntries(essays[id].refs.map(k=>[k,library.sources[k].slice(0,2)]))]))""",
                          sorted({a[1] for a in assignments}))
    checked = set()
    used = []
    for l in lessons:
        w = l["week"]
        page.evaluate("r=>location.hash=r", "course/" + str(w))
        page.wait_for_function("t=>document.querySelector('main h1')?.textContent.trim()===t", arg=l["title"])
        require(page.evaluate("""l=>{
          const w=syllabus[l.week-1], eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
          const head=[...document.querySelectorAll('main small')].find(e=>e.textContent==='At the source');
          const sources=head?[...head.nextElementSibling.querySelectorAll('a')].map(a=>a.href):[];
          return w.title===l.title && eq(w.pair,l.pair) && eq(w.readings,l.readings)
            && eq([...document.querySelectorAll('main .setReading a')].map(a=>a.hash.slice(1)),l.set_reading)
            && eq(sources,l.sources.map(k=>new URL(library.sources[k][1]).href))
        }""", l), f"lesson {w}")
        question = page.locator("main .setReading").text_content()
        for r in (x for x in records if x["week"] == w):
            route = r["route"]
            where = f"{w} {route}"
            require(r["set"] == (route in l["set_reading"]) and r["seminar"] ==
                    (1 + l["readings"].index(route) if route in l["readings"] else 0), where)
            require(not r["set"] or r["task"] in question, where + " task")
            require(r["references"] and all(r[k].strip() for k in
                    ("observed", "inspected", "application", "limit", "task")), where)
            for ref in r["references"]:
                require(links[route][ref["key"]] == [ref["label"], ref["url"]], where + " citation")
                result = access[key(ref["url"])]
                require((ref["access"], ref["final"]) == (result["result"], result["final"]), where + " access")
                used.append(key(ref["url"]))
            if route not in checked:
                page.evaluate("id=>location.hash=id", route)
                page.wait_for_function("id=>window.previous===id && document.querySelector('main .passage')", arg=route)
                require(page.locator("main h1").first.text_content().strip() == r["title"], where + " title")
                require(r["heading"] in page.locator("main .passage").first.text_content(), where + " heading")
                checked.add(route)
    print(len(lessons), "weeks,", len(records), "assignments,", len(checked), "chapters,",
          len(used), "reference uses,", len(set(used)), "targets,", len(follow), "follow-ups")
    print("Checks structure and historical access labels only. Does not verify interpretation or current availability.")


def serve(route):
    url = route.request.url.split("?")[0]
    path = (HERE / (url[len(BASE):] or "index.html")).resolve()
    if url.startswith(BASE) and HERE in path.parents and path.is_file():
        route.fulfill(path=path)
    else:
        route.abort()


if __name__ == "__main__":
    register()
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM"))
        tab = browser.new_page(service_workers="block")
        tab.set_default_timeout(9000)
        tab.route("**/*", serve)
        errors = []
        tab.on("pageerror", lambda e: errors.append(str(e)))
        check(tab)
        browser.close()
        require(not errors, str(errors))
