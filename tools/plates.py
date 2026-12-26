"""Cache the selected, unmodified Wikimedia JPEGs, keeping a source manifest."""
import json,re,urllib.request,urllib.parse,time
from pathlib import Path
folder=Path('plates')
folder.mkdir(exist_ok=True)
manifest=folder/'credits.json'
credits=json.loads(manifest.read_text()) if manifest.exists() else {}
for plate,qid in json.loads(Path('tools/selection.json').read_text()).items():
    assert re.fullmatch(r'[0-9]+_[0-9]+',plate)
    target=folder/(plate+'.jpg')
    if target.exists() and credits.get(plate,{}).get('id')==qid:continue
    catalogue=json.loads(Path('commons/a'+plate.split('_')[0]+'.json').read_text())
    work=next((w for w in catalogue['works'] if w['id']==qid),None)
    if not work:continue
    for url in dict.fromkeys([work['large'],work['thumb']]):
        if urllib.parse.urlsplit(url).hostname not in {'upload.wikimedia.org','thumb.wikimedia.org'}:continue
        time.sleep(1)
        try:
            req=urllib.request.Request(url,headers={'User-Agent':'HistoryOfLooking/1.0 (https://github.com/paullenz/art; art history teaching collection)'})
            with urllib.request.urlopen(req,timeout=40) as response:
                raw=response.read(8000001)
            if len(raw)>8000000 or not raw.startswith(b'\xff\xd8\xff'):continue
            target.write_bytes(raw)
            credits[plate]={**work,'download':url}
            print(plate,len(raw),flush=True)
            break
        except Exception as exc:
            print(plate,str(exc)[:120],flush=True)
            if getattr(exc,'code',None)==429:
                time.sleep(60)
                break
manifest.write_text(json.dumps(credits,ensure_ascii=False,indent=1)+'\n')
print('Selected images saved:',len(credits))
