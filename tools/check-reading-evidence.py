"""Cross-check the frozen reading records against an audit_ar29.py inventory.
No network access. This checks identity and completeness of records, never verdicts.
"""
import argparse
import json
from pathlib import Path
from collections import Counter
from urllib.parse import urldefrag

from audit_ar29 import require, register

ROOT = Path(__file__).resolve().parents[1]
AUDIT = ROOT / 'audit'


def read(path):
    return [json.loads(line) for line in path.read_text().splitlines() if line.strip()]


def target(url):
    return urldefrag(url).url


def validate(inventory, additions=None):
    lessons = read(AUDIT / 'course-map.jsonl')
    uses = read(AUDIT / 'lesson-passages.jsonl')
    gaps = read(AUDIT / 'lesson-exceptions.jsonl')
    access = read(AUDIT / 'reading-access.jsonl')
    if additions:
        access.extend(additions['access'])
    require(len(register())==600, 'Historical register incomplete')
    require([r['week'] for r in lessons]==list(range(1,25)), 'Week order changed')
    touched = Counter()
    for row in lessons:
        n = row['week']
        routes = [r for r in inventory if r['week']==n]
        on_page = {r['url'] for r in routes if r['route']==f'course/{n}'}
        for scope, expected in [
            ('bibliography',set(row['readings'])),
            ('set-only',set(row['set_reading'])-set(row['readings']))
        ]:
            found = {r['route'] for r in routes if r['scope']==scope}
            require(found==expected, f'Week {n} {scope} assignments differ')
            touched[scope] += len(found)
        linked = [r for r in uses if r['week']==n]
        require([r['url'] for r in linked]==row['alternatives'], f'Week {n} passage list')
        for r in linked:
            require(r['title']==row['title'] and r['route']==f'course/{n}', f'Week {n} mislabelled')
            require(all(r[k].strip() for k in ('source','task','locator','evidence','access')), str(r))
            require(r['url'] in on_page, f'Week {n} Missing {r["url"]}')
        for g in (g for g in gaps if g['week']==n):
            require(g['lesson']==row['title'] and g['url'] in on_page, f'Week {n} exception mismatch')
    required = [r for r in inventory if r['scope'] in ('bibliography','set-only','seminar')]
    counts = Counter(target(r['url']) for r in required if r['scope']!='seminar')
    observations = {r['url']:r for r in access}
    require(len(observations)==len(access),'Duplicated access record')
    require(all(target(r['url']) in observations for r in required),'Missing retrieval record')
    require(all(target(r['url']) in observations for r in uses+gaps),'Missing lesson destination')
    for url,record in observations.items():
        require(record['placements']==counts[url] and record['result']!='pending',url)
        require('art-coursework' not in url, 'Private coursework out of scope')
    print(sum(touched.values()),'assignments,',sum(counts.values()),'references,',len(counts),'bibliography targets')
    print(len(access),'observations,',len(uses),'passage uses,',len(gaps),'exception uses')


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('inventory',type=Path)
    parser.add_argument('--release-1231', action='store_true', help='Include the register, OKV and Villani checks.')
    parser.add_argument('--release-1313', action='store_true', help='Include 1231 and the Memling page and city archive.')
    args = parser.parse_args()
    additions = json.loads((AUDIT / 'reading-additions-1231.json').read_text()) if args.release_1231 or args.release_1313 else None
    if args.release_1313:
        extra = json.loads((AUDIT / 'reading-additions-1313.json').read_text())
        additions['access'].extend(extra['access'])
    validate(read(args.inventory), additions)
