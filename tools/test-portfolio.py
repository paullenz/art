"""Offline Year One checks using disposable contexts and synthetic text only.
Run from the repository root. Set CHROMIUM to a browser executable if needed.
"""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

base = 'https://localhost/art/'
root = Path.cwd()
def serve(route):
    url = route.request.url.split('?')[0]
    path = (root / (url[len(base):] or 'index.html')).resolve()
    if url.startswith(base) and root in path.parents and path.is_file():
        route.fulfill(path=path)
    else:
        route.abort()

def check(browser, width):
    page = browser.new_page(viewport={'width':width, 'height':850})
    page.set_default_timeout(8000)
    errors = []
    page.on('pageerror', lambda e:errors.append(str(e)))
    page.route('**/*',serve)
    page.goto(base+'#course')
    one = page.locator
    due = [6,12,16,21,23,24]
    weights = [10,15,15,20,15,25]
    notes = [8,12,16,21,24]
    assert len(page.evaluate(Path('tools/check-ar29-weeks.js').read_text())['checked'])==17
    for n in range(1,25):
        if n%6==0: print(width,"checking week",n,flush=True)
        page.evaluate('n=>location.hash="course/"+n',n)
        page.wait_for_function('n=>document.querySelector("main h1")?.textContent===syllabus[n-1].title',arg=n)
        if n in [7,8,12,16]:
            html=one('main').text_content()
            assert 'undefined' not in html
            for phrase in {7:['28 November 1310','1308'],8:['numeral 5','Brown'],12:['an invitation','Champmol'],16:['Siena in June','1310','two links']}[n]:
                assert phrase in html,(n,phrase)
            for part in {7:['maesta-predella-panels','#course/16'],8:['XVII_2.htm','death_toll.php','#course/16'],12:['donatellos-david','masaccios-holy-trinity'],16:['#course/7','#course/8','PMC2630035','duccio-the-annunciation']}[n]:
                assert one('main a[href*="'+part+'"]').count(),(n,part)
        route = one('.portfolioRoute')
        assert 'undefined' not in route.inner_text()
        if n not in due:
            assert route.locator('a').get_attribute('href')=='#course/'+str(next(i for i in due if i>n))
        assert one('#projectPlan').count()==int(n>=8)
        if n>=8:
            one('#projectPlan summary').click()
            for i in notes:
                field=one('[data-stage="'+str(i)+'"]')
                if i==n:
                    field.fill('Private project note '+str(i))
                if i<=n:
                    assert field.input_value()=='Private project note '+str(i)
        if n==23:
            assert 'Finish and lock your timed answer' in one('main').inner_text()
            assert 'Complete this longer task in your own time' not in one('main').inner_text()
        if n in due:
            one('.handin summary').click()
            one('#draft').fill('Weekly text')
            assert 'Weekly text' in one('#markPreview').input_value()
            one('#workType').select_option('portfolio')
            one('#portfolio').fill('Synthetic essay '+str(n))
            text=one('#markPreview').input_value()
            assert str(weights[due.index(n)])+'% of the portfolio' in text
            assert 'Synthetic essay '+str(n) in text
            if n==12: assert 'attested display' in text
            if n==16: assert 'one independent source' in text and 'Agnolo' in text
            for phrase in {21:['Silva Maroto','printed page','passage by time'],
                           23:['three precise details','rival reading','catalogue','Attribution is optional'],
                           24:['strongest objection','changed your mind','where to find it']}.get(n,[]):
                assert phrase in text,(n,phrase)
            assert not any(x in text for x in ['Weekly text','Private project note','undefined'])
            assert page.evaluate('n=>syllabus[n-1].question',n) not in text
            assert ('See timed response' if n==23 else 'See the works identified') in text
            one('#workType').select_option('exercise')
            assert 'Synthetic essay' not in one('#markPreview').input_value()
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(width,n)
    page.reload()
    one('#projectPlan summary').click()
    assert one('[data-stage="8"]').input_value()=='Private project note 8'
    with page.expect_download() as download:
        one('#courseDownload').click()
    body=download.value.path().read_text()
    assert body.count('Portfolio reminder ·')==24 and body.count('Private project note')==5
    assert all('Synthetic essay '+str(n) in body for n in due)
    page.evaluate('location.hash="course/23"')
    page.evaluate("Math.random = () => 0")
    one('#paperBody button').first.click()
    one('#paperBody .paperControls button').first.click()
    one('#paperBody textarea').fill('Separate timed answer')
    one('#paperBody .paperControls button').first.click()
    one('#paperBody .early button').first.click()
    one('.transfer').click()
    assert one('#portfolio').input_value()=='Synthetic essay 23'
    one('.handin summary').click()
    one('#workType').select_option('portfolio')
    one('#portfolio').fill('')
    one('.transfer').click()
    assert 'Separate timed answer' in one('#markPreview').input_value()
    page.evaluate('location.hash="course/final"')
    one('#practice').click()
    assert one('#responses textarea').count()==3
    one('#finishExam').click()
    one('#lockExam').click()
    one('#afterPaper').fill('Separate revision')
    assert '12.5%' in one('main').inner_text()
    assert not errors,errors
    print(width,'24 weeks, 6 portfolios, 5 project stages, export, timed handover and separate final passed')
    page.close()

def check_timed_pool(browser):
    # Simulate expiry in a fresh page, leaving the early-finish test separate.
    p=browser.new_page(viewport={'width':390,'height':844})
    p.route('**/*',serve)
    p.set_default_timeout(8000)
    p.goto(base+'#course/23')
    ids=Path('research/assessment.js').read_text().split("const pool='")[1].split("'")[0].split()
    assert ids and len(ids)==len(set(ids))
    failures=p.evaluate("""async ids=>{
     let result=[]
     for(const k of ids){
       const path=W[k].path||k+".webp"
       const img=new Image()
       img.src=path
       try{await img.decode()}catch(e){result.push(k)}
       if(!img.naturalWidth||!img.naturalHeight)result.push(k)
     }
     return result
    }""",ids)
    print(len(ids),'images checked',failures,flush=True)
    assert not failures
    p.evaluate('Math.random=()=>0')
    p.locator('#paperBody button').first.click()
    p.locator('#paperBody .paperControls button').first.click()
    p.locator('#paperBody textarea').fill('Saved before the time limit')
    p.evaluate('''()=>{const now=Date.now();Date.now=()=>now+5401000}''')
    p.locator('.transfer').wait_for()
    assert p.locator('#paperBody textarea').get_attribute('readonly') is not None
    assert 'Saved before the time limit' in p.locator('#paperBody textarea').input_value()
    assert '90 minutes' in p.locator('#paperBody textarea').input_value()
    print('90 minute clock simulated. Answer locked and retained.',flush=True)
    p.close()

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
    for width in (320,1280):
        check(browser,width)
    check_timed_pool(browser)
    browser.close()
