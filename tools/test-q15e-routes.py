"""Browser regression: source-only Gaspar Vaz objects, evidence filtering and week 24 returns.
Run from repository root with Playwright Chromium (CHROMIUM may specify executable).
"""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path.cwd()
base='https://localhost/art/'
def serve(route):
    url=route.request.url.split('?')[0]
    path=(root/(url[len(base):] or 'index.html')).resolve()
    if url.startswith(base) and root in path.parents and path.is_file():
        route.fulfill(path=path)
    else:
        route.abort()
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
    for width in [320,390,1280]:
        p=browser.new_page(viewport={'width':width,'height':844},accept_downloads=True)
        errors=[]
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.route('**/*',serve)
        p.goto(base+'#course/24',wait_until='domcontentloaded')
        p.locator('#notes').fill('Gaspar Vaz test')
        for route in ['a170','170_1','170_2','170_3','compare/170_2/161_3','connections/a170']:
            p.locator('.catalogueVisit a[href="#'+route+'"]').click()
            p.wait_for_url(base+'#'+route)
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
            assert p.locator('meta[name=robots]').get_attribute('content').find('noindex')>=0
            if route=='a170':
                p.locator('.reading .passage').first.wait_for()
                assert 'São João de Tarouca' in p.locator('.reading').inner_text()
            elif route.startswith('170_'):
                p.locator('.italianReading').wait_for()
                assert p.locator('main figure img').count()==0
                assert p.locator('main figure a.viewWork').count()
            elif route.startswith('compare'):
                p.locator('[data-scale]').click()
                assert 'source only' in p.locator('#physicalScale').inner_text().lower()
            else:
                assert p.locator('#tieFocus').input_value()=='a170'
                assert p.locator('#threads [role=listitem]').count()==3
                p.locator('#tieEvidence').select_option('documented')
                assert p.locator('#threads [role=listitem]').count()==1
            p.locator('.courseReturn a[href="#course/24"]').click()
            assert p.locator('#notes').input_value()=='Gaspar Vaz test'
        with p.expect_download() as dl:
            p.locator('#courseDownload').click()
        assert 'Gaspar Vaz test' in dl.value.path().read_text()
        assert not errors,errors
        print(width,'week return, notes, external objects, comparison and evidence filters verified')
        p.close()
    browser.close()
