"""Resolve the artists already present on the site and their illustrated works.
The records are catalogue entries, not art-historical certifications.
"""
import os,html,json,re,time,urllib.parse,urllib.request,urllib.error
from pathlib import Path
def read(url,params,attempts=3):
    for try_n in range(attempts):
        try:
            req=urllib.request.Request(url+'?'+urllib.parse.urlencode(params),headers={'User-Agent':'HistoryOfLooking/1.0 (https://github.com/paullenz/art; art history teaching collection)','Accept':'application/json'})
            with urllib.request.urlopen(req,timeout=72) as r:
                return json.load(r)
        except Exception as e:
            print('Request error',url,str(e)[:160],flush=True)
            if try_n+1==attempts: raise
            time.sleep(min(60,int(getattr(e,'headers',{}).get('Retry-After',4*(try_n+1)))))
def field(d,name):return d.get(name,{}).get('value','')
def label(s):return html.unescape(re.sub('<[^>]*>','',s)).strip()
def normal(s):return urllib.parse.unquote(s).replace('_',' ').strip().casefold()
A,W,_=json.loads(Path('data.js').read_text().split('=',1)[1])
for i,name in enumerate(['Andrea del Verrocchio','Pietro Perugino','Domenico Ghirlandaio','Donato Bramante','Michelangelo','Raphael','Giorgione','Titian','Sebastiano del Piombo','Lorenzo Lotto','Tintoretto','Paolo Veronese'],23):
    if len(A)==i:A.append(dict(id='a'+str(i),title=name,wiki=name))
out=Path('commons')
out.mkdir(exist_ok=True)
ids=read('https://www.wikidata.org/w/api.php',dict(action='wbgetentities',sites='enwiki',titles='|'.join(a['wiki'].replace('_',' ') for a in A),props='sitelinks',sitefilter='enwiki',format='json'))['entities']
names={normal(d['sitelinks']['enwiki']['title']):qid for qid,d in ids.items() if 'enwiki' in d.get('sitelinks',{})}
print('Artists',names,flush=True)
def works(qid,prop='P170'):
    query="""SELECT DISTINCT ?item ?img ?en ?it ?fr ?collectionName ?year ?typeName ?qual WHERE {
    ?item wdt:P170 wd:ARTIST; wdt:P18 ?img; p:P170 ?claim.
    ?claim ps:P170 wd:ARTIST; a wikibase:BestRank.
    OPTIONAL { ?claim pq:P5102 ?qual. }
    OPTIONAL { ?item rdfs:label ?en FILTER(LANG(?en)='en') }
    OPTIONAL { ?item rdfs:label ?it FILTER(LANG(?it)='it') }
    OPTIONAL { ?item rdfs:label ?fr FILTER(LANG(?fr)='fr') }
    OPTIONAL { ?item wdt:P195/rdfs:label ?collectionName FILTER(LANG(?collectionName)='en') }
    OPTIONAL { ?item wdt:P31/rdfs:label ?typeName FILTER(LANG(?typeName)='en') }
    OPTIONAL { ?item wdt:P571 ?date. BIND(YEAR(?date) AS ?year) }
    }""".replace('ARTIST',qid).replace('P170',prop)
    return read('https://query.wikidata.org/sparql',dict(query=query,format='json'))['results']['bindings']
def catalogue(i,a):
    qid=names[normal(a['wiki'])]
    rows=works(qid)
    if i in (2,7,26,27,28):
        try:rows+=works(qid,'P84')
        except Exception as err:print('Architecture unavailable',str(err))
    existing={normal(w['file']) for w in W.values() if w['a']==i}
    files={}
    seen=set()
    for r in rows:
        fn=urllib.parse.unquote(field(r,'img').split('Special:FilePath/')[-1]).replace('_',' ')
        item=field(r,'item').split('/')[-1]
        if not re.search(r'\.(jpe?g|png|webp|tiff?)$',fn,re.I) or normal(fn) in existing or item in seen: continue
        if field(r,'typeName') in {'human','Wikimedia category','Wikimedia disambiguation page'}: continue
        if not re.fullmatch(r'Q\d+',item) or '/' in fn: continue
        title=field(r,'en') or field(r,'it') or field(r,'fr') or fn.rsplit('.',1)[0]
        files[fn]=dict(id=item,title=title,year=field(r,'year'),kind=field(r,'typeName'),museum=field(r,'collectionName'),qualified=bool(field(r,'qual')))
        seen.add(item)
    results=[]
    print(a['title'],qid,len(files),'candidates',flush=True)
    keys=list(files)
    for j in range(0,len(keys),35):
        time.sleep(0.6)
        chunk=keys[j:j+35]
        batch=read('https://commons.wikimedia.org/w/api.php',dict(action='query',prop='imageinfo',iiprop='url|extmetadata|size',iiextmetadatafilter='Artist|Credit|LicenseShortName|LicenseUrl|Attribution|Restrictions',iiurlwidth=500,titles='|'.join('File:'+x for x in chunk),format='json',formatversion=2))
        for p in batch['query']['pages']:
            name=p['title'][5:]
            if name not in files or not p.get('imageinfo'):continue
            info=p['imageinfo'][0]
            meta=info.get('extmetadata',{})
            lic=field(meta,'LicenseShortName')
            photo=label(field(meta,'Attribution') or field(meta,'Artist'))
            url=info.get('thumburl',info['url'])
            if not lic or urllib.parse.urlsplit(url).hostname not in {'upload.wikimedia.org','thumb.wikimedia.org'}:continue
            url=url.split('?')[0]
            large=info.get('responsiveUrls',{}).get('2',url).split('?')[0]
            if urllib.parse.urlsplit(large).hostname not in {'upload.wikimedia.org','thumb.wikimedia.org'}:large=url
            if not (lic.lower().startswith(('cc by','cc0','public domain','pd-','pdm'))):continue
            if not photo and 'by' in lic.lower():continue
            results.append(dict(**files[name],file=name,thumb=url,large=large,source=info['descriptionurl'],by=photo or a['title'],lic=lic,license=field(meta,'LicenseUrl')))
    results.sort(key=lambda w:(w['year'] or '9999',w['title']))
    print(a['title'],len(results),'usable records',flush=True)
    target=out/(a['id']+'.json')
    if results and (not target.exists() or len(results)>=len(json.loads(target.read_text())['works'])):
        target.write_text(json.dumps(dict(artist=qid,works=results),ensure_ascii=False,indent=1)+'\n')
for i,a in enumerate(A):
    if os.getenv('GITHUB_EVENT_NAME')=='push' and (out/(a['id']+'.json')).exists():continue
    try:catalogue(i,a)
    except Exception as err: print('Could not process',a['title'],str(err)[:180],flush=True)
    time.sleep(0.7)
missing=[a['id'] for a in A if not (out/(a['id']+'.json')).exists()]
if missing:print('::warning::Missing catalogues '+str(missing))
