"""Offline audit of a frozen edition. Run from the repo root. See AUDIT-METHOD.md."""
import argparse
from collections import Counter
from hashlib import sha256
import json
import os
from pathlib import Path
import re
from urllib.parse import urldefrag, urlparse

HERE = Path(__file__).resolve().parents[1]
BASE = 'https://localhost/art/'
ROUTES = dict(B=r'a\d+', O=r'\d+_\d+', C=r'connections/a\d+', H=r't\d+', W=r'course/(?:[1-9]|1\d|2[0-4])')
TARGET = Counter({(k, band): n for k in ROUTES for band, n in [('G', 12), ('T', 8)]})
FIELDS = ('id band route title passage claim subject predicate value source url locator '
          'evidence access checked verdict rationale overlap reviewed_by').split()


def require(ok, why):
    if not ok:
        raise ValueError(why)


def normal(text):
    return ' '.join(re.findall(r'\w+', text.casefold()))


def register():
    lines = (HERE / 'ACADEMIC-AUDIT.md').read_text().splitlines()
    rows = [s.split('|') for s in lines if re.match(r'^\d{3}\|[GT]\|', s)]
    require(Counter(r[0] for r in rows) == Counter(f'{n:03}' for n in range(1, 501)),
            'Missing or repeated original audit IDs')
    digest = sha256('\n'.join('|'.join(r) for r in rows).encode()).hexdigest()
    require(digest == '7b2fff2ba93d3fb95a9325e2e39ead446de427165f1a8f4cc631cdce60d12b19',
            'Original 500 changed. Record amendments separately.')
    prior = {r[0]: (r[2].strip('[').split(']')[0], r[3]) for r in rows}
    for line in '\n'.join(lines).replace('\\n|','\n|').splitlines():
        if re.match(r'^\| [BOCHW]5\d\d \|',line):
            _,key,_,page,claim,*_ = [s.strip() for s in line.split('|')]
            require(key not in prior, key)
            prior[key]=(page.replace('Week ','course/'),claim)
    require(len(prior)==600, 'Original follow-up register incomplete')
    return prior


def neighbours(row, prior):
    route = row['route']
    tokens = set(normal(row['claim']).split())
    return {i for i,(r,p) in prior.items() if r == route or
            (route.startswith('connections/') and route.split('/')[1] in re.split('[./]',r)) or
            ('_' in route and r=='a'+route.split('_')[0]) or
            len(tokens & set(normal(p).split())) >= 3}


def fingerprint(root):
    # Include every runtime data shard, even if the selected pages did not fetch it.
    paths = {'index.html', *re.findall(r'<script src="([^"?]+)', (root/'index.html').read_text())}
    paths.update(str(p.relative_to(root)) for p in (root/'records').rglob('*.json'))
    digest = sha256()
    for name in sorted(paths):
        digest.update(name.encode() + b'\0' + sha256((root/name).read_bytes()).digest())
    return digest.hexdigest()


def check_rows(rows, prior, complete=False):
    from datetime import date
    seen, facts, counts = dict(prior), set(), Counter()
    for row in rows:
        key = row['id']
        for f in FIELDS:
            require(isinstance(row.get(f), str) and row[f].strip(), f'{key}: missing {f}')
        require(re.fullmatch(r'[BOCHW]-\d{3}', key) and key not in seen, f'{key}: invalid or reused ID')
        group = key[0]
        require(re.fullmatch(ROUTES[group], row['route']), f'{key}: route/category mismatch')
        require(row['band'] in ('G','T'), f'{key}: sampling band')
        counts[group, row['band']] += 1
        require(counts <= TARGET, f'{key}: category or band overflow')
        require(row['verdict'] in ('supported','qualified','contradicted','unverifiable'), f'{key}: verdict')
        require(row['access'] in ('full','partial','restricted','unavailable'), f'{key}: access')
        if row['access'] != 'full':
            require(row['verdict']=='unverifiable', f'{key}: supply an inspected source or mark unverifiable')
        if row['verdict'] != 'supported':
            require(isinstance(row.get('follow_up'),str) and row['follow_up'].strip(),
                    f'{key}: missing follow-up')
        require(urlparse(row['url']).scheme in ('https','http') and urlparse(row['url']).hostname,
                f'{key}: missing source URL')
        date.fromisoformat(row['checked'])
        require(len(row['passage'].split()) >= 5, f'{key}: excerpt too short')
        require(len(row['locator'].split()) >= 2 and len(row['evidence'].split()) >= 5,
                f'{key}: provide a locator and account of the evidence')
        fact = tuple(normal(row[f]) for f in ('subject','predicate','value'))
        require(all(fact) and fact not in facts, f'{key}: repeated fact')
        facts.add(fact)
        require(normal(row['claim']) not in {normal(p) for _,p in seen.values()}, f'{key}: repeated claim')
        # Known cross-category duplicates. Other paraphrases require review.
        words = normal(' '.join([row['claim'],*fact])).split()
        require(not ('arnolfini' in words and '1434' in words), f'{key}: recheck 078/O504 separately')
        require(not ({'luca','andrea'} <= set(words) and
                     any(w.startswith(('teach','taught','train','pupil','apprent','master')) for w in words)),
                f'{key}: recheck 018/C502 separately')
        require(not ('margherita' in words and 'lippi' in words and 'buti' not in words
                     and any(w.startswith('vow') for w in words)), f'{key}: check B502 subject')
        refs = row.get('compared')
        require(isinstance(refs,list) and set(refs) <= seen.keys(), f'{key}: invalid prior IDs')
        same = neighbours(row,seen)
        require(same <= set(refs), f'{key}: compare {sorted(same-set(refs))}')
        seen[key]=(row['route'],row['claim'])
    if complete:
        require(counts == TARGET, f'Incomplete sample. Remaining {dict(TARGET-counts)}')
    return counts


def check_page(page, row):
    key, route = row['id'], row['route']
    page.goto(BASE+'#'+route, wait_until='domcontentloaded')
    page.wait_for_function('r=>location.hash==="#"+r && window.previous===r.split("/")[0]',arg=route)
    page.locator('main h1').first.wait_for()
    title = page.locator('main h1').first.text_content().strip()
    require(title == row['title'], f'{key}: found {title} on {route}')
    if key[0] in 'BH':
        page.locator('main .passage').first.wait_for()
        scope = 'main .passage'
    elif key[0]=='C':
        edge = page.evaluate('id=>[...ConnectionPaths.reviewed.values()].find(x=>x.id===id)',row['edge'])
        require(edge and route.split('/')[1] in (edge['from'],edge['to'])
                and row['passage'] in edge['statement'], f'{key}: wrong edge or statement')
        scope = 'main .tieEvidence'
    elif key[0]=='W':
        scope = 'main .course.week'
    else:
        scope = 'main'
    paragraphs = page.locator(scope).evaluate_all(
        "els=>els.flatMap(e=>[...e.querySelectorAll('p,li,h2,h3,small,td,figcaption')].map(x=>x.textContent))")
    require(any(' '.join(row['passage'].split()) in ' '.join(p.split()) for p in paragraphs),
            f'{key}: passage absent from {route}')


def inventory(page):
    page.goto(BASE+'#course',wait_until='domcontentloaded')
    page.evaluate('async()=>{await StudyText.all();await ChapterText.all()}')
    weeks = page.evaluate('()=>syllabus.map(w=>({title:w.title,pair:w.pair,readings:w.readings}))')
    require(len(weeks)==24, 'Unexpected syllabus size')
    output=[]
    for n,w in enumerate(weeks,1):
        lesson=f'course/{n}'
        page.evaluate('r=>location.hash=r',lesson)
        page.wait_for_function('t=>document.querySelector("main h1")?.textContent.trim()===t',arg=w['title'])
        assigned=page.locator('main .setReading a').evaluate_all('links=>links.map(a=>a.hash.slice(1))')
        require(len(assigned)==3 and len(set(assigned))==3, f'{lesson}: set reading list')
        chapters=list(dict.fromkeys([*w['readings'],*assigned]))
        refs=page.evaluate('''ids=>ids.flatMap(id=>essays[id].refs.map(k=>
            [id,k,...library.sources[k].slice(0,2)]))''',chapters)
        for route,k,label,url in refs:
            scope='bibliography' if route in w['readings'] else 'set-only'
            output.append([n,scope,route,k,label,url])
        for route in dict.fromkeys([lesson,*w['pair'],*chapters]):
            page.evaluate('r=>location.hash=r',route)
            page.wait_for_function('r=>window.previous===r.split("/")[0]',arg=route)
            page.locator('main h1').first.wait_for()
            if route in chapters:
                page.locator('main .passage').first.wait_for()
            if route.startswith('course/'):
                require(page.locator('main h1').first.text_content().strip()==w['title'], route)
            links=page.evaluate('''()=>[...document.querySelectorAll('main a[href]')]
                .filter(a=>/^https?:/.test(a.protocol)&&a.origin!==location.origin)
                .map(a=>[a.closest('.methodReading,.sourcePractice,.evidenceSeminar')?'seminar':'page',
                         a.textContent.trim(),a.href])''')
            for scope,label,url in links:
                output.append([n,scope,route,'',label,url])
    return output


def check_selection(planned, sample):
    # Compare both sides on the same frozen fields. Inspection can supply a
    # more precise source or locator. Selection-only risk notes stay on file.
    fields = 'id band route title passage claim subject predicate value'.split()
    by_id = {r['id']: r for r in planned}
    require(len(planned) == len(by_id) == 100 and
            Counter((r['id'][0], r['band']) for r in planned) == TARGET, 'Invalid selection')
    for original in planned:
        group = original['id'][0]
        require(all(isinstance(original.get(k), str) and original[k].strip() for k in fields)
                and re.fullmatch(ROUTES[group], original['route'])
                and (group != 'C' or (isinstance(original.get('edge'), str) and original['edge'].strip())),
                f"{original['id']}: invalid selection fields or route")
    for row in sample:
        original = by_id.get(row['id'])
        require(original and all(original[k] == row.get(k) for k in fields)
                and original.get('edge') == row.get('edge'), 'Unregistered or altered selection')


def run(args):
    from playwright.sync_api import sync_playwright
    root=args.edition.resolve()
    data=json.loads(args.ledger.read_text())
    require(re.fullmatch('[0-9a-f]{40}', data['edition']), 'Invalid edition SHA')
    require(fingerprint(root)==data['fingerprint'], 'Edition mismatch. Use the frozen snapshot in the ledger.')
    if data['sample']:
        selection=json.loads(args.selection.read_text())
        require(selection['edition']==data['edition'], 'Sample and selection edition differ')
        check_selection(selection['rows'], data['sample'])
    counts=check_rows(data['sample'],register(),args.complete)
    errors=[]
    def serve(r):
        path=(root/(r.request.url.split('?')[0][len(BASE):] or 'index.html')).resolve()
        if r.request.url.startswith(BASE) and root in path.parents and path.is_file():
            r.fulfill(path=path)
        else:
            r.abort()
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
        page=browser.new_page(service_workers='block')
        page.set_default_timeout(9000)
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.route('**/*',serve)
        for row in data['controls']+data['sample']:
            page.goto('about:blank')
            check_page(page,row)
        if args.inventory:
            rows=inventory(page)
            for *_,url in rows:
                require(urlparse(url).scheme in ('http','https') and urlparse(url).hostname, str(url))
            refs=[r for r in rows if r[1]=='bibliography']
            combined=refs+[r for r in rows if r[1]=='set-only']
            urls={urldefrag(r[-1]).url for r in combined}
            print('Combined placements, keys, URLs, HTTP targets:',len(combined),
                  len({r[3] for r in combined}),len({r[-1] for r in combined}),len(urls))
            extra={urldefrag(r[-1]).url for r in rows if r[1]=='seminar'}-urls
            print('Bibliography placements, keys, URLs, HTTP targets:',len(refs),len({r[3] for r in refs}),
                  len({r[-1] for r in refs}),len({urldefrag(r[-1]).url for r in refs}))
            print('Additional seminar targets:',len(extra),'All distinct targets:',len({urldefrag(r[-1]).url for r in rows}))
            with args.inventory.open('x') as out:
                for row in rows:
                    print(json.dumps(dict(zip(['week','scope','route','key','label','url'],row)),ensure_ascii=False),file=out)
        browser.close()
    require(not errors, str(errors))
    print('Controls:',len(data['controls']),'Sample rows:',sum(counts.values()),'/ 100',dict(counts))
    print('Verdicts:',dict(Counter(r['verdict'] for r in data['sample'])))
    print('Access:',dict(Counter(r['access'] for r in data['sample'])))
    print('Structural checks only. Editorial sign-off and source inspection are separate.')


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--edition',type=Path,required=True)
    parser.add_argument('--ledger',type=Path,default=HERE/'audit/ar29.json')
    parser.add_argument('--selection',type=Path,default=HERE/'audit/selection.json')
    parser.add_argument('--inventory',type=Path,help='Create a new local JSONL file')
    parser.add_argument('--complete',action='store_true')
    run(parser.parse_args())
