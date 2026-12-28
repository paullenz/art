import os, sys, re
from pathlib import Path
live = '--live' in sys.argv
edition = re.search(r'records/reader-([0-9a-f]+)\.js',Path("index.html").read_text()).group(1)
chapters = [
 ('a52','A grandmother and a civic feast','52_1/53_1','Stinche'),
 ('a53','Who gets the best place on the floor?','53_1/11_2','pavement'),
 ('a45','What to do with two free hands','45_1/52_1','headdress'),
 ('a55','Two books and a window','55_1/53_1','fastening')
]
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(proxy={'server':os.environ['HTTPS_PROXY']} if live and 'HTTPS_PROXY' in os.environ else None,executable_path=os.environ.get('CHROMIUM'),args=['--no-sandbox'])
 t=b.new_page(ignore_https_errors=True,viewport={'width':320,'height':850})
 errors=[]
 t.on('pageerror',lambda e:errors.append(str(e)))
 def serve(r):
  path=r.request.url.split('/art/')[-1].split('?')[0] or 'index.html'
  if Path(path).is_file(): r.fulfill(path=path)
  else: r.abort()
 if not live:t.route('**/*',serve)
 def go(key):
  t.evaluate("a=>location.hash=a",key)
  t.wait_for_timeout(150)
 t.goto('https://paullenz.github.io/art/?edition='+edition+'#a52',wait_until='domcontentloaded',timeout=100000)
 assert 'reader-'+edition in t.content()
 assert 'noindex' in t.locator('meta[name=robots]').get_attribute('content')
 t.locator('.reading .passage').first.wait_for()
 for w in [320,390,1280]:
  t.set_viewport_size({'width':w,'height':850})
  for a,heading,pair,term in chapters:
   go(a)
   t.get_by_text(heading,exact=True).first.wait_for()
   assert t.evaluate('document.documentElement.scrollWidth<=innerWidth'),(w,a)
   t.locator('.reading a[href="#compare/'+pair+'"]').first.click()
   t.locator('.pair img').first.wait_for()
   t.wait_for_function("()=>document.querySelectorAll('.pair img').length===2 && [...document.querySelectorAll('.pair img')].every(i=>i.naturalWidth>0)")
   assert t.evaluate('document.documentElement.scrollWidth<=innerWidth'),(w,pair)
  print(w,'passed',flush=True)
 go('a52')
 t.get_by_text('Study notes & bookmarks',exact=True).click()
 t.get_by_role('button',name='Favourite',exact=True).click()
 t.get_by_label('Private note',exact=True).fill('Anne note')
 go('course/final')
 t.locator('#practice').click()
 t.locator('#responses textarea').first.fill('Practice response')
 go('course/14')
 t.locator('#notes').fill('Week response')
 with t.expect_download() as d:t.locator('#courseDownload').click()
 assert 'Week response' in d.value.path().read_text()
 go('search')
 for a,heading,pair,term in chapters:
  t.locator('#query').fill(term)
  t.locator('#results a[href="#'+a+'"]').first.wait_for()
 print('search and export passed')
 t.reload(wait_until='domcontentloaded',timeout=100000)
 go('a52')
 t.get_by_text('Study notes & bookmarks',exact=True).click()
 assert t.get_by_label('Private note',exact=True).input_value()=='Anne note'
 assert 'solid' in t.get_by_role('button',name='Favourite',exact=True).get_attribute('class')
 go('course/final')
 assert t.locator('#responses textarea').first.input_value()=='Practice response'
 assert not errors,errors
 print('notes, favourites and assessment passed')
