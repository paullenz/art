"""Offline smoke test for all first-year internal links, including optional routes.
Run from the repository root. No real accounts or student data.
"""
from pathlib import Path
from collections import Counter
import os
import sys

from playwright.sync_api import sync_playwright
from audit_ar29 import BASE, require

ROOT = Path.cwd()


def serve(route):
    url = route.request.url.split('?')[0]
    path = (ROOT / (url[len(BASE):] or 'index.html')).resolve()
    if url.startswith(BASE) and ROOT in path.parents and path.is_file():
        route.fulfill(path=path)
    else:
        route.abort()


def check(browser, width):
    page = browser.new_page(viewport={'width':width, 'height':844}, service_workers='block')
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.route('**/*', serve)
    page.goto(BASE+'#course', wait_until='domcontentloaded')
    page.evaluate('async()=>{await StudyText.all();await ChapterText.all()}')
    page.evaluate("""()=>{
      window.loadLessonLink=async route=>{
        const frame=()=>new Promise(resolve=>requestAnimationFrame(resolve))
        if(location.hash!=='#'+route){
          await new Promise((resolve,reject)=>{
            const timer=setTimeout(()=>reject(Error('Navigation timeout '+route)),8000)
            window.addEventListener('hashchange',()=>{clearTimeout(timer);resolve()},{once:true})
            location.hash=route
          })
        }
        await frame()
        const main=document.querySelector('main')
        const title=main.querySelector('h1')?.textContent?.trim()
        if(!title || window.previous!==route.split('/')[0] ||
           document.documentElement.scrollWidth>innerWidth+1 || main.innerText.includes('undefined'))
          throw Error('Check '+route+' at '+innerWidth+'px ('+title+')')
        return title
      }
    }""")
    destinations = Counter()
    for n in range(1,25):
        links = page.evaluate("""async n=>{
           const title=await loadLessonLink('course/'+n)
           if(title!==syllabus[n-1].title)throw Error('Wrong lesson '+n)
           return [...document.querySelectorAll('main a[href^="#"]')].map(a=>a.hash.slice(1))
        }""",n)
        destinations.update(links)
    if '--field-guides' in sys.argv:
        guides = sorted(r for r in destinations if r.startswith('visits/') and r.count('/')==1)
        require(len(guides)==46, 'Reconcile field guides with the course map')
        print(width,'week links',sum(destinations.values()),len(destinations),flush=True)
        extra = Counter()
        for r in guides:
            links=page.evaluate('''async r=>{
              await loadLessonLink(r)
              return [...document.querySelectorAll('main a[href^="#"]')].map(a=>a.hash.slice(1))
            }''',r)
            extra.update(links)
        print(width,'field guides',len(guides),'links',sum(extra.values()),len(extra),flush=True)
        destinations.update(extra)
    headings = {}
    for route in destinations:
        headings[route] = page.evaluate('r=>loadLessonLink(r)', route)
        require(not errors, str((route, errors)))
    print(width, sum(destinations.values()), 'links;', len(headings), 'destinations', flush=True)
    page.close()
    return headings


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
    phone = check(browser,320)
    desktop = check(browser,1280)
    require(phone==desktop,'Destination headings or routes differ by width')
    browser.close()
