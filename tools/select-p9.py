"""Replay the 30 December draw without contacting sources. Output to stdout."""
import json
import runpy
from audit_ar29 import HERE, ROUTES, check_selection, neighbours, normal, register, require

calculate = runpy.run_path(str(HERE/'tools/check-p9-frame.py'))['calculate']
audit = HERE/'audit'
ledger = json.loads((audit/'p9-1522.json').read_text())
# Numbers refer to draft draw_order, never week numbers or file positions.
reject = {
    'C': {1:'1455 C-019 already tests whether the child can reach the oldest king’s head.'},
    'O': {7:'055 already dates the Santa Trinita panel to around 1290. Different precision is unsafe.',
          26:'O502 already gives the same Uffizi dating of the Ognissanti panel.'}
}
targeted = {
    'B':[13,15,16,19,20,21,22,25],
    'O':[14,16,20,22,24,27,30,31],
    'C':[14,17,18,19,23,24,25,26],
    'H':[13,15,16,17,18,19,21,22],
    'W':[13,14,16,17,18,19,22,23]
}
out = dict(edition=ledger['edition'], fingerprint=ledger['fingerprint'],
           frames_commit='620efb8dff2d80124445ff541bacb539069bb597',
           design='p9-design-1522.md', excluded=[], rows=[])
seen = register()
facts = set()
for cat in ROUTES:
    frame = json.loads((audit/f'p9-frame-{cat.lower()}.json').read_text())
    require(frame['edition']==ledger['edition'],cat)
    draft = frame['candidates']
    require(calculate([dict(x) for x in draft],ledger)==draft,cat)
    eligible = []
    for x in draft:
        reason = reject.get(cat,{}).get(x['draw_order'])
        if reason:
            out['excluded'].append(dict(category=cat,digest=x['digest'],reason=reason))
        else:
            eligible.append(dict(x,draft_order=x['draw_order']))
    ranked = calculate(eligible,ledger)
    general = ranked[:12]
    targeted_rows = [next(x for x in ranked[12:] if x['draft_order']==n) for n in targeted[cat]]
    for n,x in enumerate(general+targeted_rows,101):
        key = f'{cat}-{n}'
        row = dict(x, id=key,band='G' if n<113 else 'T')
        triple = tuple(normal(row[k]) for k in ('subject','predicate','value'))
        require(triple not in facts and normal(row['claim']) not in {normal(p) for _,p in seen.values()},key)
        row['selection_reason'] = 'SHA-256 with one route before repeats' if n<113 else row['risk']
        row['comparison_queue'] = sorted(neighbours(row,seen))
        seen[key]=(row['route'],row['claim'])
        facts.add(triple)
        out['rows'].append(row)
check_selection(out['rows'],out['rows'])
print(json.dumps(out,ensure_ascii=False,indent=2))
