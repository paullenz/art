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
        if scope=='header' and dest not in ('home','search'):
            page.locator('#siteMenu summary').click()
        page.locator(scope+' a[href="#'+dest+'"]:visible').first.click()
        page.wait_for_url(base+'#'+dest)
        check()
    def home():
        click('home','header')
    def go(dest):
        page.evaluate('dest=>location.hash=dest',dest)
        page.wait_for_url(base+'#'+dest)
        check()
    assert page.locator('.ways a').count()==6
    assert page.locator('.ways a').evaluate_all('a=>a.slice(0,2).map(x=>x.hash)')==['#discover','#study']
    assert page.locator('#siteMenu a[href="#study"]').count()==1
    assert not page.locator('a[href="#about"]').count()
    assert page.locator('.hero small').inner_text().lower()=='western european art · 1250–1600'
    assert page.evaluate("all.every(o=>o.year<=1600)&&publishedArtists.every(a=>a.keys.every(k=>inPeriod(W[k])))")
    if width==390:
        for old in ['about','a71','35_1','t50','course/y2w01','compare/35_1/35_2']:
            page.evaluate('key=>location.hash=key',old)
            page.wait_for_url(base+'#home')
            check()
        go('compare')
        assert page.locator('.pairModes button').first.get_attribute('aria-pressed')=='true'
        page.locator('.pairBrowser input').fill('Dürer')
        assert page.locator('.comparisonCard').count()>=2
        page.locator('.comparisonCard').first.click()
        page.locator('.pairReading').wait_for()
        page.locator('.layoutToggle').click()
        assert page.locator('.stacked').count()
        page.go_back()
        assert page.locator('.pairBrowser input').input_value()=='Dürer'
        page.locator('.pairModes button').nth(1).click()
        assert page.locator('.comparisonCard').count()
        page.locator('.pairModes button').nth(2).click()
        page.fill('#pickWork','Vermeer')
        assert not page.locator('.options button').count()
        page.fill('#pickWork','Arnolfini')
        page.locator('.options button').first.click()
        page.fill('#pickWork','Cardsharps')
        page.locator('.options button').first.click()
        page.locator('.makePair').click()
        page.wait_for_url(base+'#compare/12_1/35_2')
        check()
        home()
    toggle=page.locator('#siteMenu summary')
    assert not page.locator('#siteMenu nav').is_visible()
    toggle.focus()
    page.keyboard.press('Enter')
    assert page.locator('#siteMenu nav').is_visible()
    page.keyboard.press('Escape')
    assert not page.locator('#siteMenu nav').is_visible()
    assert page.evaluate("document.activeElement===document.querySelector('#siteMenu summary')")
    click('discover','.ways')
    cards=page.locator('.discoverGrid a')
    total=cards.count()
    assert total>=200
    urls=cards.evaluate_all('links=>links.map(a=>a.hash)')
    assert len(set(urls))==total
    themed=[]
    theme=page.locator('#discoveryTheme')
    for value in range(8):
        theme.select_option(str(value))
        assert cards.count()>=10
        themed.extend(cards.evaluate_all('links=>links.map(a=>a.hash)'))
    assert sorted(themed)==sorted(urls)
    theme.select_option('')
    featured=cards.first.get_attribute('href')
    assert page.locator('.discoverGrid a:visible').count()==total
    seen=set()
    for i in range(total if width==390 else 12):
        page.locator('#surprise').click()
        page.wait_for_function('seen=>location.hash.startsWith("#discover/")&&!seen.includes(location.hash)',arg=list(seen))
        seen.add(page.evaluate('location.hash'))
        check()
        paragraphs=page.locator('.discoveryText p')
        assert paragraphs.count()>=5 and all(p.is_visible() for p in paragraphs.all())
        assert len(' '.join(paragraphs.all_text_contents()).split())>=165
        assert len(set(paragraphs.all_text_contents()))==paragraphs.count()
        for dest in page.locator('.discoveryText a[href^="#discover/"]').evaluate_all('links=>links.map(a=>a.hash)'):
            assert dest in urls and dest!=page.evaluate('location.hash')
        page.locator('.enlargeLook').click()
        assert page.locator('dialog').is_visible()
        page.keyboard.press('Escape')
        page.wait_for_function("document.querySelector('.lookPair img').naturalWidth>0")
    click('discover','main')
    assert featured!=cards.first.get_attribute('href')
    click('discover/43_8','main')
    click('43_10','.discoveryText')
    click('discover/43_8','.walkBar')
    click('discover','main')
    assert not page.locator('.discover a[href="#study"],.discover a[href^="#guide/"],.discover progress').count()
    home()
    click('study','.ways')
    click('guide/rooms','.guideMenu')
    click('5_9','.guidePicture')
    page.get_by_text('Study notes & bookmarks',exact=True).first.click()
    page.get_by_label('Private note').first.fill('Columns')
    click('guide/rooms','.walkBar')
    page.reload(wait_until='domcontentloaded')
    click('notebook','header')
    assert page.locator('#saved a[href="#5_9"]').count()==1
    home()
    assert not page.locator('.continueWalk').count()
    go('5_9')
    assert page.get_by_label('Private note').input_value()=='Columns'
    assert not page.locator('.walkBar').count()
    home()
    click('ideas','.ways')
    assert page.locator('.subjectMenu a:visible').count()==10
    page.locator('#query').fill('women artists')
    assert page.locator('#subjectMatches a[href="#a74"]').is_visible()
    assert not page.locator('.subjectMenu').is_visible()
    page.locator('#query').fill('mirrors')
    click('guide/glass','#subjectMatches')
    assert page.locator('.guidePicture').count()==3
    home()
    click('course','.ways')
    click('course/1','.courseCover')
    assert page.locator('.handin summary').first.inner_text().endswith('owner only')
    home()
    click('gallery','.ways')
    assert not page.locator('#type').is_visible()
    page.locator('.filters summary').click()
    page.locator('#type').select_option('Artist')
    check()
    page.locator('#type').select_option('Gallery')
    page.locator('.filters summary').click()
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
    assert page.locator('.cityGrid a[href="#visits/london"] h2').bounding_box()['y']<844
    assert not page.locator('.visitExtras').evaluate('el=>el.open')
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
    click('compare/35_2/359_1','main')
    assert page.locator('.pairQuestion').inner_text()
    assert not page.locator('.pair select').first.is_visible()
    page.locator('.changePair').click()
    page.locator('#pickWork').fill('Arnolfini')
    page.locator('.options button').filter(has_text='The Arnolfini Portrait').first.click()
    page.locator('.makePair').click()
    page.wait_for_url(base+'#compare/12_1/359_1')
    go('a343')
    assert not page.locator('main a[href="#veneto"]').count()
    click('timeline','header')
    assert page.locator('.timelineIntro').is_visible()
    click('study','header')
    assert page.locator('.guideCard').count()>=50
    page.locator('#guideTheme').select_option('Nature')
    assert page.locator('.guideCard:visible').count()>=6
    click('guide/wind','.guideMenu')
    assert page.locator('.guidePicture').count()==3
    click('study','main')
    assert page.locator('#guideTheme').input_value()=='Nature'
    page.locator('#guideTheme').select_option('')
    assert not page.locator('#quiz').is_visible()
    page.locator('.quiz summary').click()
    assert page.locator('#quiz button:visible').count()==4
    click('guide/babies','.guideMenu')
    assert page.locator('.guideSources a').count()==4
    assert 'bless' in page.locator('.pictureLesson').inner_text()
    assert page.locator('.guidePicture figcaption a').evaluate_all('links=>links.map(a=>a.hash)')==['#0_1','#2_10','#1_2']
    click('study','main')
    for key,anchor,absent in [
        ('discover/83_2','tapestry','fire'),
        ('discover/67_1','second cow','human legs'),
        ('discover/149_2','paper','hood'),
        ('guide/body','shoulders','This photograph'),
        ('guide/light','risen Christ','closed configuration'),
        ('guide/touch','Joseph','further along this gallery'),
        ('guide/artifice','two photographs','Ghiberti'),
        ('discover/167_3','Hardwick Old Hall','Beneath the roofline'),
        ('guide/food','tapestry','fire'),
        ('guide/self','Catharina van Hemessen','Sofonisba'),
        ('guide/artifice','paper','edge of the veil'),
    ]:
        go(key)
        prose=page.locator('.pictureLesson' if key.startswith('guide/') else '.singleLook').inner_text()
        assert anchor in prose and absent.lower() not in prose.lower(),key
        if key=='discover/149_2':
            assert page.locator('.discoveryText a[href="#discover/149_1"]').count()==1
    go('study')
    for guide in ('rooms','thrones','patrons','glass'):
        click('guide/'+guide,'.guideMenu')
        assert page.locator('.pictureLesson figure').count()==3
        assert page.locator('.guidePicture p:visible').count()>=6
        assert page.locator('.guideConclusion').is_visible()
        assert not page.locator('.walkBar, .pictureLesson details').count()
        for button in page.locator('.pictureLesson button').all():
            button.scroll_into_view_if_needed()
            page.wait_for_function('img=>img.naturalWidth>0',arg=button.locator('img').element_handle())
            button.click()
            assert page.locator('dialog').is_visible()
            page.keyboard.press('Escape')
        click('study','main')
    if width==390:
        go('search')
        assert page.evaluate("""()=>{
          const titles=[
           ...Discover.items.map(([id,title])=>['discover/'+id,title]),
           ...Object.entries(ReaderNav.articles).map(([id,g])=>['guide/'+id,g.name]),
           ...Object.entries(previousTitles).map(([id,title])=>['discover/'+id,title])]
          return titles.every(([route,title])=>shortMatches(title)[0]?.[0]===route)
        }""")
        for term,slug in [('How do you paint the wind?','guide/wind'),('What would give the cheat away?','discover/35_2')]:
            page.locator('#query').fill(term)
            assert page.locator('#results a').first.get_attribute('href')=='#'+slug
        page.locator('#query').fill('Monet')
        assert not page.locator('#results a[href="#a0"]').count()
        go('discover')
        page.select_option('#discoveryTheme','1')
        target=page.locator('.discoverGrid a').nth(14)
        target.scroll_into_view_if_needed()
        y=page.evaluate('scrollY')
        target.click()
        page.locator('.singleLook').wait_for()
        page.evaluate('scrollTo(0,document.documentElement.scrollHeight)')
        page.locator('.returnPicture').click()
        assert page.locator('dialog').is_visible()
        page.keyboard.press('Escape')
        page.go_back()
        page.wait_for_function('y=>Math.abs(scrollY-y)<4',arg=y)
        assert page.locator('#discoveryTheme').input_value()=='1'
        for key in page.evaluate('Object.keys(paths)'):
            go('subject/'+key)
            assert page.locator('.pathPage .guideCard').count()==4
            assert 'undefined' not in page.locator('main').inner_text()
        for pair in page.evaluate('Object.keys(pairReadings)'):
            for order in [pair,'/'.join(reversed(pair.split('/')))]:
                go('compare/'+order)
                assert len(page.locator('.pairReading').inner_text().split())>=145
        go('t11')
        page.locator('.essayStart button').click()
        assert page.evaluate("document.activeElement.id==='part-1'")
    page.evaluate("() => {Storage.prototype.setItem=()=>{throw new Error('storage unavailable')}}")
    for old,new in [('walk/rooms/2','rooms'),('walk/glass/8','glass'),('finish/patrons','patrons')]:
        page.evaluate('k=>location.hash=k',old)
        page.wait_for_url(base+'#guide/'+new)
        assert page.locator('.guidePicture').count()==3
    check()
    print(width,'six journeys, search, notes, history and blocked storage passed',flush=True)
    page.context.close()

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
    for width in ([int(os.environ["TEST_WIDTH"])] if "TEST_WIDTH" in os.environ else (390,320,1280)):
        exercise(browser,width)
    browser.close()
