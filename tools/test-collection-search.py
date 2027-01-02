"""Test ranked search, date and medium filters, and keyboard/history behaviour offline.
Run from the repository root with Playwright and CHROMIUM pointing at Chromium.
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
        return route.fulfill(path=path)
    return route.abort()


def exercise(browser, width):
    page = browser.new_page(viewport={'width': width, 'height': 844}, reduced_motion='reduce')
    page.set_default_timeout(10000)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.route('**/*', serve)
    page.goto(base+'#search', wait_until='domcontentloaded')
    field = page.locator('#query')
    results = page.locator('#results a.tile')

    def check():
        page.wait_for_function("document.querySelector('#readingStatus')?.textContent===''")
        assert not errors, errors
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1"), field.input_value()

    def search(term):
        field.fill(term)
        check()
        links = results.evaluate_all('xs=>xs.map(x=>x.hash)')
        assert len(links) == len(set(links)), (term, 'duplicate links')
        return links

    page.locator('[data-example="Arnolfini"]').click()
    check()
    assert results.first.get_attribute('href') == '#12_1'
    assert field.input_value() == 'Arnolfini'
    for term, first in [
        ('Jan van Eyk', '#a12'), ('Botticeli', '#a17'), ('Durer', '#a43'),
        ('Pieter Brueg', '#a42'), ('Brueghel', '#a42'), ('The Last Supper', '#22_100'),
        ('DaVinci Last Supper', '#22_100'), ('Annunciation before 1450', '#1_9'),
        ('The Birth of Venus', '#17_13'), ('St George and the dragon', '#15_2'),
        ('How do you paint the wind?', '#guide/wind'), ('What would give the cheat away?', '#discover/35_2'),
        ('A difficult customer for a portrait painter', '#discover/44_4'),
        ('NG186', '#12_1'), ('perspectvie', '#t11')
    ]:
        assert search(term)[:1] == [first], (term, results.first.text_content() if results.count() else None)
    assert '#a176' in search('perspectvie')
    assert '#29_3' not in search('cats')
    assert '#12_1' in search('oil on oak')
    assert '#a74' in search('women artists')
    assert '#74_1' in search('paintings by women')
    assert '#218_1' in search('works by women') and '#218_1' not in search('paintings by women')
    assert '#150_2' not in search('portraits by women')
    assert '#a17' in search('Italian artists')
    assert all(k.startswith('#a') for k in search('Italian artists'))
    for term, lo, hi in [('Annunciation before 1450', 0, 1449), ('Italy 1450–1500', 1450, 1500)]:
        links = search(term)
        assert links and page.evaluate("([xs,lo,hi])=>xs.every(k=>{const o=entry(k.slice(1));return o.year>=lo&&o.year<=hi})", [links,lo,hi])
    assert not search('Monet')
    page.locator('[data-reset-search]').click()
    assert field.input_value() == ''
    page.locator('.filters summary').click()
    page.locator('#type').select_option('Gallery')
    page.locator('.filters summary').click()
    assert search('Harvesters')[0] == '#42_1'
    results.first.focus()
    page.keyboard.press('Enter')
    page.wait_for_url(base+'#42_1')
    page.go_back()
    page.wait_for_function("document.activeElement.hash==='#42_1'")
    assert field.input_value() == 'Harvesters'
    assert page.locator('#type').input_value() == 'Gallery'
    links = search('National Gallery London')
    assert '#12_1' in links
    page.locator('[data-group="Artworks"]').click()
    link = results.nth(12)
    assert link.is_visible()
    destination = link.get_attribute('href')
    link.click()
    page.wait_for_url(base+destination)
    page.go_back()
    page.wait_for_url(base+'#search')
    check()
    assert results.nth(12).is_visible()
    assert field.input_value() == 'National Gallery London'
    assert not errors, errors
    page.context.close()
    print(width, 'catalogue searches, filters, keyboard, expanded results and Back passed', flush=True)


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
    for size in (390, 320, 1280):
        exercise(browser, size)
    browser.close()
