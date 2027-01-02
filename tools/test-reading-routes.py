"""Offline Playwright checks for the public reading routes, from repository root."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path.cwd()
base = 'https://localhost/art/'


def serve(route):
    url = route.request.url.split('?')[0]
    path = (root / (url[len(base):] or 'index.html')).resolve()
    if url.startswith(base) and root in path.parents and path.is_file():
        return route.fulfill(path=path)
    return route.abort()


def exercise(browser, width, height):
    page = browser.new_page(viewport={'width': width, 'height': height},
                            has_touch=width < 700, reduced_motion='reduce')
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.route('**/*', serve)
    page.set_default_timeout(10000)

    def go(route):
        page.evaluate('route => location.hash = route', route)
        page.wait_for_url(base + '#' + route)

    def landing():
        page.wait_for_function("""() => {
            const h=document.activeElement, bar=document.querySelector('.readerTools')
            if (!bar || !h.id.startsWith('part-')) return false
            const y=h.getBoundingClientRect().top
            return y >= bar.getBoundingClientRect().bottom && y < innerHeight / 2 &&
                bar.querySelector('select').value === h.id
        }""")
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
        return page.evaluate('document.activeElement.textContent')

    page.goto(base + '#home', wait_until='domcontentloaded')
    choices = page.locator('.browseWays a:visible')
    assert choices.evaluate_all('a=>a.slice(0,8).map(e=>e.hash)') == [
        '#gallery', '#artists', '#ideas', '#study', '#discover', '#wander', '#compare', '#visits']
    if width < 700:
        assert choices.count() == 8
        assert choices.evaluate_all("""a=>a.every(e=>{
            const r=e.getBoundingClientRect()
            return r.top>=0 && r.bottom<=innerHeight && r.height>=44
        })""")
        page.set_viewport_size({'width': 1024, 'height': 768})
        page.locator('.browseWays a[href="#timeline"]').wait_for()
        page.set_viewport_size({'width': width, 'height': height})
        page.locator('.welcome .browseWays').wait_for()
    page.locator('#siteMenu > summary').click()
    if width < 700:
        page.locator('.navGroup > summary:text-is("Learn")').click()
    page.locator('#siteMenu a[href="#course"]').click()
    page.locator('.courseCover').wait_for()
    go('42_2')
    page.locator('details.courseLinks:has(a[href="#course/13"]) summary').last.click()
    page.locator('.courseLinks a[href="#course/13"]:visible').last.click()
    page.wait_for_url(base + '#course/13')
    page.locator('.handin').first.wait_for(state='attached')

    go('wander/45/0')
    page.locator('[data-journey="45/0/1"]').click()
    assert landing() == 'A patron, seasonal work and the scale of a room'
    page.locator('.walkContext [data-journey="45/0/2"]').click()
    page.locator('.pairReading').wait_for()
    page.go_back()
    page.locator('.walkContext').wait_for()
    page.locator('.walkContext [data-journey="45/0/0"]').click()
    page.wait_for_url(base + '#guide/snow')

    go('a65')
    box = page.locator('.optionalReading').first
    box.wait_for()
    assert not box.evaluate('d=>d.open')
    box.locator('summary').focus()
    for state in (True, False):
        page.keyboard.press('Space')
        assert box.evaluate('d=>d.open') == state
    page.locator('.readerTools select').select_option('part-10')
    assert landing() == 'Cranach’s patrons and workshop'
    assert box.evaluate('d=>d.open')
    go('a68/section/7')
    assert landing() == 'Identifying the London sitters'
    assert box.evaluate('d=>d.open')

    for route, selector in [('42_1', '.picturePassage a'), ('guide/rooms', '.nextReads a[href*="/section/"]')]:
        go(route)
        link = page.locator(selector).first
        title = link.evaluate('a=>a.lastChild.textContent.replace(" →","")')
        link.click()
        assert landing() == title
        page.locator('.readingContext a').first.click()
        page.wait_for_url(base + '#' + route)
        link.wait_for()
    assert not errors, errors
    print(width, 'home, course access, walks, optional study and passage links passed', flush=True)
    page.context.close()


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
    for size in [(320, 568), (390, 844), (1280, 800)]:
        exercise(browser, *size)
    browser.close()
