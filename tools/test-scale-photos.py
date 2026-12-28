"""Run from the repository root with Python, Playwright and Chromium.

Read the actual local application in an isolated context. No external requests.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os

root = Path.cwd()
base = 'https://localhost/art/'

def local(route):
    url = route.request.url.split('?')[0]
    path = (root / (url[len(base):] or 'index.html')).resolve()
    if url.startswith(base) and root in path.parents and path.is_file():
        route.fulfill(path=path)
    else:
        route.abort()

with sync_playwright() as driver:
    browser = driver.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
    page = browser.new_page()
    page.route('**/*', local)
    page.goto(base + '#compare/12_0/12_1', wait_until='domcontentloaded')
    report = page.evaluate("""async () => {
        const results = []
        for (const w of works.filter(w => w.year >= 1250 && w.year <= 1600)) {
            const item = WorkComparison.measurement(w.id)
            if (item.reason) continue
            const photo = new Image()
            photo.src = w.path || w.id + '.webp'
            await photo.decode()
            const [x,y] = w.size || artworkSize[w.id]
            if (photo.naturalWidth !== x || photo.naturalHeight !== y ||
                w.external || !item.source.startsWith('https://')) throw Error(w.id)
            results.push(w.id)
        }
        return results.sort()
    }""")
    expected = '12_0 12_1 12_4 19_7 19_8 28_3 30_4 30_20 32_7 32_10 34_7 48_3 157_1 157_2'
    assert report == sorted(expected.split()), report
    page.locator('[data-scale]').click()
    assert page.locator('svg.sizeChart image').count() == 2
    assert page.locator('#physicalScale a').count() == 2
    assert page.evaluate("""() => {
        const w = W['12_0']
        const prior = w.path
        try {
            w.path = 'replacement.webp'
            return !!WorkComparison.measurement(w.id).reason
        } finally { w.path = prior }
    }""")
    browser.close()
    print(len(report), 'decoded photographs, citations, chart and substitution guard passed')
