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

def exercise(browser, width):
    page = browser.new_page(viewport={'width':width,'height':860},accept_downloads=True)
    page.set_default_timeout(10000)
    errors = []
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.route('**/*',serve)
    page.route('**/12_1.webp',lambda r:r.abort())
    page.goto(base+'#gallery',wait_until='domcontentloaded')
    tile = page.locator('a.tile[href="#12_1"]')
    tile.scroll_into_view_if_needed()
    tile.get_by_text('Image unavailable · Open the study').wait_for()
    page.unroute('**/12_1.webp')
    tile.focus()
    page.keyboard.press('Enter')
    page.locator('.italianReading').wait_for()
    assert 'noindex' in page.locator('meta[name=robots]').get_attribute('content')

    def go(key):
        page.evaluate('key=>location.hash=key',key)
        page.wait_for_url(base+'#'+key)
        page.wait_for_function('key=>window.previous===key',arg=key.split('/')[0])
        fit()

    def fit():
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(width,page.url)

    go('compare/12_0/12_1')
    page.locator('[data-scale]').click()
    heights = page.evaluate('Array.from(document.querySelectorAll(".sizeChart image"),i=>i.getBoundingClientRect().height)')
    assert abs(heights[0]/heights[1]-26/82.2)<.001
    page.locator('[data-separate]').click()
    page.get_by_label('Zoom work 1').fill('4')
    assert page.get_by_label('Zoom work 2').input_value()=='1'
    page.locator('.detailWindow').first.focus()
    page.keyboard.press('ArrowRight')
    page.wait_for_function('document.querySelector(".detailWindow").scrollLeft>0')
    page.locator('[data-fit]').click()
    assert page.get_by_label('Zoom both works').input_value()=='1'
    go('compare/12_1/12_10')
    page.locator('[data-scale]').click()
    assert 'mirror' in page.locator('#physicalScale').inner_text()
    assert page.locator('.sizeChart').count()

    assert page.locator('.sizeChart rect[stroke-dasharray]').count()==1
    assert 'Estimate' in page.locator('#physicalScale').inner_text()
    for pair,word in [('0_1/2_10','384'),('7_4/8_8','surround'),('3_1/11_1','Disputed'),
                      ('10_7/12_1','667'),('9_8/9_1','height only'),('20_4/21_4','586'),('66_5/66_6','668'),('20_4/21_4','586'),('66_5/66_6','668'),('21_6/21_7','source only')]:
        go('compare/'+pair)
        page.locator('[data-scale]').click()
        assert word in page.locator('#physicalScale').inner_text()
        assert page.locator('.sizeChart').count()==int(pair!='21_6/21_7')
        fit()
    go('ideas')
    page.locator('.subjectMenu a[href="#subject/space"]').click()
    page.locator('.pathPage a[href="#guide/rooms"]').click()
    page.locator('.nextReads a[href="#guide/glass"]').click()
    page.locator('.guideLinks a[href="#mirrors/ideas"]').click()
    links = page.locator('.mirrorStops h2 a')
    links.first.wait_for()
    keys = links.evaluate_all('els=>els.map(el=>el.hash)')
    assert len(set(keys))==8
    for i,key in enumerate(keys):
        links.nth(i).click()
        page.wait_for_url(base+key)
        fit()
        page.locator('.mirrorPath a[href="#mirrors/ideas"]').click()
        page.wait_for_url(base+'#mirrors/ideas')
    go('connections')
    for value,n in [('reviewed',175),('inferred',18),('observed',76),('disputed',9),('documented',72)]:
        page.locator('#tieEvidence').select_option(value)
        assert page.locator('#threads [role=listitem]').count()==n
        fit()
    page.locator('#tieReset').click()
    page.locator('#tieFocus').select_option('a10')
    page.locator('#tieNeighbours a[href="#connections/a9"]').focus()
    page.keyboard.press('Enter')
    page.wait_for_url(base+'#connections/a9')
    page.go_back()
    assert page.locator('#tieFocus').input_value()=='a10'
    for key,pair in [('a18','16_2/18_8'),('a50','50_2/48_1')]:
        go(key)
        page.locator('.thread a[href="#compare/'+pair+'"]').first.click()
        page.wait_for_url(base+'#compare/'+pair)
        page.locator(".pair img").nth(1).wait_for(state="attached")
        assert page.locator('.pair img').count()==2

    go('course/final')
    page.locator('#practice').click()
    answer=page.locator('#responses textarea').first
    answer.fill('Practice response')
    go('visits/london/12_1')
    page.locator('textarea[data-field]').first.fill('Visit response')
    with page.expect_download() as visit:
        page.locator('[data-download]').first.click()
    assert 'Visit response' in visit.value.path().read_text()
    go('course/14')
    page.locator('#notes').fill('Week response')
    page.locator('a[href="#compare/12_1/12_10"]').first.click()
    page.locator('.courseReturn a[href="#course/14"]').first.click()
    page.wait_for_url(base+'#course/14')
    page.reload(wait_until='domcontentloaded')
    assert page.locator('#notes').input_value()=='Week response'
    with page.expect_download() as course:
        page.locator('#courseDownload').click()
    exported=course.value.path().read_text()
    assert 'Week response' in exported and 'Visit response' in exported
    go('course/final')
    assert answer.input_value()=='Practice response'
    page.wait_for_load_state('networkidle')
    assert not errors,errors
    page.context.close()
    print(width,'connected routes, assessment, notes and exports passed',flush=True)

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
    for size in (320,390,1280):
        exercise(browser,size)
    browser.close()
