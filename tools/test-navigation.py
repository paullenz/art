"""Offline integration checks. Run at repository root with Python Playwright.
Each width uses a fresh disposable context, with no access to real saved data.
"""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path.cwd()
base = 'https://localhost/art/'

def serve(route):
    url = route.request.url.split('?')[0]
    path = (root / (url[len(base):] or 'index.html')).resolve()
    if url.startswith(base) and root in path.parents and path.is_file():
        route.fulfill(path=path)
    else:
        route.abort()

def exercise(browser,width):
    page=browser.new_page(viewport={'width':width,'height':844})
    page.set_default_timeout(10000)
    errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.route('**/*',serve)
    page.goto(base,wait_until='domcontentloaded')
    def check():
        page.wait_for_timeout(70)
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(width,page.url)
        assert not errors,errors
    def click(dest,scope=''):
        page.locator(scope+' a[href="#'+dest+'"]:visible').first.click()
        page.wait_for_url(base+'#'+dest)
        check()
    def home():
        click('home','header')
    def go(dest):
        page.evaluate('dest=>location.hash=dest',dest)
        page.wait_for_url(base+'#'+dest)
        check()
    assert page.locator('.ways a').count()==5
    click('discover','.ways')
    cards=page.locator('.discoverGrid a')
    assert cards.count()==12
    featured=cards.first.get_attribute('href')
    page.locator('.moreLooks summary').click()
    assert page.locator('.discoverGrid a:visible').count()==12
    seen=set()
    for i in range(12):
        page.locator('#surprise').click()
        page.wait_for_function('seen=>location.hash.startsWith("#discover/")&&!seen.includes(location.hash)',arg=list(seen))
        seen.add(page.evaluate('location.hash'))
        check()
        page.locator('.lookPair details summary').click()
        assert page.locator('.lookPair details p').is_visible()
        page.wait_for_function("document.querySelector('.lookPair img').naturalWidth>0")
    click('discover','main')
    assert featured!=cards.first.get_attribute('href')
    click('walk/rooms/1','main')
    page.get_by_text('Study notes & bookmarks',exact=True).click()
    page.get_by_label('Private note').fill('Columns')
    click('walk/rooms/2','.walkBar')
    click('a10','main')
    click('walk/rooms/2','.walkBar')
    page.reload(wait_until='domcontentloaded')
    click('notebook','header')
    assert page.locator('#saved a[href="#5_9"]').count()==1
    click('walk/rooms/2','.continueWalk')
    click('walk/rooms/3','.walkBar')
    click('finish/rooms','.walkBar')
    home()
    assert not page.locator('.continueWalk').count()
    go('5_9')
    assert page.get_by_label('Private note').input_value()=='Columns'
    assert not page.locator('.walkBar').count()
    home()
    click('ideas','.ways')
    page.locator('#query').fill('mirrors')
    click('mirrors/ideas','#subjectMatches')
    click('walk/glass/1','main')
    for i in range(2,9):
        click('walk/glass/'+str(i),'.walkBar')
    click('finish/glass','.walkBar')
    home()
    click('course','.ways')
    click('course/1','.courseCover')
    assert page.locator('.handin summary').first.inner_text().endswith('owner only')
    home()
    click('gallery','.ways')
    page.locator('#query').fill('Harvesters')
    page.wait_for_function("document.querySelector('#readingStatus')?.textContent===''")
    tile=page.locator('#results a[href="#42_1"]')
    assert tile.bounding_box()['y']<844
    tile.focus()
    page.keyboard.press('Enter')
    page.wait_for_url(base+'#42_1')
    click('seasons','main')
    page.go_back()
    page.wait_for_url(base+'#42_1')
    page.go_back()
    page.wait_for_url(base+'#gallery')
    check()
    assert page.locator('#query').input_value()=='Harvesters'
    page.wait_for_function("document.activeElement.hash==='#42_1'", timeout=2500)
    assert page.evaluate('document.activeElement.hash')=='#42_1',page.evaluate('[history.state,document.activeElement.outerHTML.slice(0,120)]')
    home()
    click('visits','.ways')
    for city in ['oxford','london']:
        click('visits/'+city,'main')
        click('visits/'+city+'/short','main')
        click('visits','main')
    click('search','header')
    for word,dest in [('Oxford','visits/oxford'),('illuminated manuscripts','bookarts'),('Durer','prints')]:
        page.locator('#query').fill(word)
        assert page.locator('#subjectMatches a[href="#'+dest+'"]').count()
    go('35_2')
    assert page.locator('a[href="#compare/35_2/359_1"]').count()
    assert not page.locator('main a[href="#veneto"]').count()
    go('a343')
    assert not page.locator('main a[href="#veneto"]').count()
    click('timeline','header')
    assert page.evaluate('scrollY>0')
    click('study','header')
    assert page.locator('#quiz button').count()==4
    page.evaluate("() => {Storage.prototype.setItem=()=>{throw new Error('storage unavailable')}}")
    go('walk/rooms/1')
    assert 'temporary' in page.locator('.walkBar').inner_text()
    check()
    print(width,'five journeys, search, notes, history and blocked storage passed',flush=True)
    page.context.close()

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
    for width in ([int(os.environ["TEST_WIDTH"])] if "TEST_WIDTH" in os.environ else (390,320,1280)):
        exercise(browser,width)
    browser.close()
