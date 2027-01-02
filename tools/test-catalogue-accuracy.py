"""Check public credits, links between views, deferred copy and maker searches.
Run from repository root with CHROMIUM set to a Chromium executable.
"""
import os
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def check(page, base):
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(base + "#search", wait_until="domcontentloaded")
    page.evaluate("StudyText.all()")
    page.fill("#query", "Arnolfini")
    page.wait_for_function("document.querySelector('#readingStatus')?.textContent===''")
    report = page.evaluate("""() => {
      const failures=[]
      const verify=(ok,why)=>{if(!ok)failures.push(why)}
      const search=text=>{
        query=text
        CollectionSearch.run()
        return [...main.querySelectorAll('#results a.tile')].map(x=>x.hash.slice(1))
      }
      for(const w of works){
        verify(w.displayYear&&objectFiles[w.id]?.[0]&&label(w),w.id+' metadata')
        const el=document.createElement('div')
        el.innerHTML=figureCredit(w)
        for(const a of el.querySelectorAll('a'))verify(entry(a.hash.slice(1)),w.id+' contributor')
        if(w.contributors)verify(!el.textContent.includes('undefined'),w.id+' roles')
      }
      for(const artist of publishedArtists){
        const hits=search('works by '+artist.title)
        verify(new Set(hits).size===hits.length&&hits.every(id=>W[id]&&inPeriod(W[id])),artist.id+' maker search')
      }
      const matches={
        'works by Pieter de Pannemaker':['128_1'],
        'works by Willem de Pannemaker':['128_2'],
        'works by Mabel':[], 'works by Marietta Barovier':[],
        'works by Levina Teerlinc':[], 'works by Volcxken Diericx':[],
        'works by Lucia Anguissola':['219_2','219_3','219_4'],
        'works by Cornelis Cort':['349_1'],
        'works by Hans Lützelburger':['44_6','44_7'],
        'works by Richard de Montbaston':[]
      }
      for(const [q,expected] of Object.entries(matches)){
        const result=search(q)
        verify(result.sort().join()===expected.sort().join(),[q,result])
      }
      for(const [q,id] of [
        ['works by Leonardo','22_101'],['works by Giorgione','29_12'],
        ['works by Dürer','43_30'],['Dürer 1575','43_30'],
        ['works by Bruegel','42_8'],['works by Galle','350_2'],
        ['active in 1471','a43'],['active in 1453','a22'],
        ['active in 1458','a17'],['active in 1527','a42'],
        ['works by Jean Colombe','259_1'],['works by Bourgot','318_1']
      ])verify(!search(q).includes(id),q+' unexpected '+id)
      for(const [q,id] of [
        ['red turban','12_0'],['red chaperon','12_0'],['active in 1500','a43'],
        ['Dionisio','a157'],['works by Galle','350_1'],['works by Galle','42_8'],
        ['works by Jost de Negker','137_3'],['works by Hans Burgkmair','143_1'],
        ['works by Sofonisba Anguissola','219_1'],['active in 1553','a169'],
        ['works by Robert Campin','47_2']
      ])verify(search(q).includes(id),q+' missing '+id)
      verify(main.querySelector('#results').innerText.includes('Workshop and circle'),'workshop heading')
      let links=0
      for(const [id,set] of pictureSets){
        verify(set.ids.length===new Set(set.ids).size&&set.ids.length>1,id+' duplicate')
        const el=document.createElement('div')
        el.innerHTML=otherViews(W[id])
        const related=[...el.querySelectorAll('a')].map(a=>a.hash.slice(1))
        verify(!related.includes(id)&&related.length===set.ids.length-1,id+' view count')
        for(const other of related){
          verify(W[other]&&pictureSets.get(other)===set&&set.ids.includes(other),id+' to '+other)
          links++
        }
      }
      const missing=Object.keys(essays).filter(id=>essays[id].lines.some(line=>/^§[0-9]+§$/.test(line)))
      verify(!missing.length,['missing paragraphs',missing])
      return {pictures:works.length,artists:publishedArtists.length,comparisons:Object.keys(pairReadings).length,
        sets:new Set(pictureSets.values()).size,views:pictureSets.size,links,failures}
    }""")
    print(report, flush=True)
    assert not report["failures"]
    for width in (320, 1280):
        page.set_viewport_size({"width": width, "height": 880})
        for route, phrase in [
            ("a157", "Dionisio Vivas"), ("a289", "Hope Walker"), ("a330", "East Anglia"),
            ("a343", "Two views of a later chasuble"), ("350_1", "Washington impression"),
            ("12_10", "The Arnolfini Portrait"), ("259_1", "Tomb of François II and Marguerite de Foix"),
            ("29_12", "Painting and X-ray"), ("221_2", "Paolo Morigia"),
            ("143_2", "Jost de Negker"), ("222_3", "Undated")
        ]:
            page.evaluate("r=>{history.replaceState(null,'','#'+r);render()}", route)
            assert phrase in page.locator("main").text_content(), (route, phrase)
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"), (route, width)
            assert not errors, errors


with ThreadingHTTPServer(("127.0.0.1", 0), Handler) as server, sync_playwright() as pw:
    threading.Thread(target=server.serve_forever, daemon=True).start()
    browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
    check(browser.new_page(reduced_motion="reduce"), f"http://127.0.0.1:{server.server_port}/")
    browser.close()
    server.shutdown()
