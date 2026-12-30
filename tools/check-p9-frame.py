"""Check draft AR29 frames offline before editorial selection or source work."""
import argparse
import json
import os
import re
from collections import Counter
from hashlib import sha256
from pathlib import Path

from playwright.sync_api import sync_playwright

from audit_ar29 import BASE, HERE, ROUTES, check_page, fingerprint, neighbours, normal, register, require


def calculate(rows, edition):
    prior = register()
    old = json.loads((HERE / 'audit/package9-selection-1455.json').read_text())['rows']
    controls = edition['controls']
    require(len(prior) == 600 and len(old) == 100 and len(controls) == 5, 'Incomplete exclusions')
    prior.update({'1455/' + x['id']: (x['route'], x['claim']) for x in old})
    prior.update({x['id']: (x['route'], x['passage']) for x in controls})
    seen = set()
    for row in rows:
        cat = row['category']
        route = row['route']
        require(re.fullmatch(ROUTES[cat], route), route)
        require(all(row[k].strip() for k in ('passage','title','claim','subject','predicate','value','risk')), route)
        fact = tuple(normal(row[k]) for k in ('subject', 'predicate', 'value'))
        require(fact not in seen and all(fact), str(fact))
        seen.add(fact)
        digest = sha256('\n'.join([edition['edition'], route, row['passage'], row['claim']]).encode()).hexdigest()
        row.update(digest=digest, compare_first=sorted(neighbours(row, prior)))
        require(normal(row['claim']) not in {normal(p) for _, p in prior.values()}, route + ' repeats claim')
    out = []
    for cat in ROUTES:
        routes = Counter()
        group = sorted((x for x in rows if x['category'] == cat), key=lambda x:x['digest'])
        for rank, row in enumerate(group, 1):
            routes[row['route']] += 1
            row.update(hash_rank=rank, occurrence=routes[row['route']])
        for rank,row in enumerate(sorted(group, key=lambda x:x['occurrence']), 1):
            row.update(draw_order=rank)
            out.append(row)
    return out


def rendered(root, rows):
    weeks = [json.loads(line) for line in (HERE/'audit/course-map.jsonl').read_text().splitlines()]
    def serve(request):
        url = request.request.url
        path = (root/(url.split('?')[0][len(BASE):] or 'index.html')).resolve()
        if url.startswith(BASE) and root in path.parents and path.is_file():
            request.fulfill(path=path)
        else:
            request.abort()
    errors = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
        page = browser.new_page(service_workers='block')
        page.set_default_timeout(9000)
        page.route('**/*', serve)
        page.on('pageerror', lambda e:errors.append(str(e)))
        for row in rows:
            key = row['category'] + str(row['draw_order'])
            page.goto('about:blank')
            check_page(page, dict(row, id=key))
            if row['category']=='C':
                links = page.locator('main .tieEvidence').evaluate_all("""(els, text) => els
                    .filter(e => e.querySelector('p').textContent.includes(text))
                    .map(e => [...e.querySelectorAll('p:nth-of-type(2) a')].map(a=>a.getAttribute('href')))""",row['passage'])
                require(links == [row['targets']], f'{key} wrong edge links {links}')
            if row['category']=='W':
                n = row['map_week']
                expected = weeks[n-1]
                require(expected['week']==n and row['route']==f'course/{n}',key)
                week, sources = page.evaluate("""async n=>{
                  await StudyText.all()
                  await ChapterText.all()
                  return [syllabus[n-1],library.sources]
                }""",n)
                require(all(week[k]==expected[k] for k in ('title','pair','readings')),key)
                require(week['task']==row['passage'],key)
                urls = [sources[k][1] for k in expected['sources']] + expected['alternatives']
                require(urls == row['targets'],key)
        browser.close()
    require(not errors, str(errors))


if __name__=='__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('frame', type=Path)
    parser.add_argument('--edition', required=True, type=Path)
    args = parser.parse_args()
    root = args.edition.resolve()
    doc = json.loads(args.frame.read_text())
    ledger = json.loads((HERE/'audit/p9-1522.json').read_text())
    require(doc['edition']==ledger['edition'] and fingerprint(root)==ledger['fingerprint'], 'Edition mismatch')
    actual = calculate([dict(x) for x in doc['candidates']], ledger)
    require(actual and actual == doc['candidates'], 'Rank or comparison mismatch')
    rendered(root, actual)
    print(Counter(x['category'] for x in actual), 'draft candidates. No source verdicts.')
