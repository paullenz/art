// Pass this function expression to Playwright page.evaluate in a fresh context.
// Start at the built #course page. Run separately at 320 and 1280 CSS pixels.
// Check page errors in the driver and inspect the rendered pages as well.
(async () => {
  const cases = [[[1],"A label with a question mark"],[[2,"t5"],"A reputation measured in lines of verse"],[[6],"A commission and a possible position"],[[8,"t7"],"Two paintings on the same side of a catastrophe"],[[15,"13_1"],"The distance between a gesture and its audience"],[[21,"21_3"],"An argument across a hinge"],[[23,"34_8"],"How many people stand behind a single instruction?"],[[24,"30_7"],"A medieval building in an ancient past"],[[18,"t19","17_13"],"Chloris"]]
  const checked = []
  const assert = (ok, msg) => {
    if (!ok) throw new Error(location.hash + ' at ' + innerWidth + 'px — ' + msg)
  }
  const frame = () => new Promise(resolve => requestAnimationFrame(resolve))
  const open = selector => {
    const items = document.querySelectorAll('main ' + selector)
    assert(items.length === 1, selector + ' count ' + items.length)
    const box = items[0]
    if (!box.open) box.querySelector('summary').click()
    assert(box.open && box.getBoundingClientRect().height > 0, 'cannot open ' + selector)
    return box
  }
  for (const [ids, phrase] of cases) {
    for (const id of ids) {
      const week = typeof id === 'number'
      const route = week ? 'course/' + id : id
      const old = document.querySelector('main .methodReading')
      location.hash = route
      const deadline = performance.now() + 10000
      while (performance.now() < deadline) {
        const current = document.querySelector('main .methodReading')
        if (current && current !== old) break
        await new Promise(resolve => setTimeout(resolve, 40))
      }
      assert(!old?.isConnected, 'previous page still visible')
      const box = open('.methodReading')
      assert(box.textContent.includes(phrase), 'wrong seminar')
      assert(!box.textContent.includes('undefined'), 'missing reference')
      assert(box.querySelector('a[href^="https://"]'), 'missing source')
      if (week) {
        const exercise = open('.sourcePractice')
        assert(exercise.querySelector('p')?.textContent.trim(), 'empty exercise')
      }
      if (id === 21) {
        const page = document.querySelector('main')
        for (const word of ['Optional film', 'Silva Maroto', 'Gibson', 'full credit'])
          assert(page.textContent.includes(word), word)
        for (const part of ['gibson-bosch-iconography.pdf#page=17', 'The-Garden-of-Earthly-Delights-Triptych', 'icLESpoS7rI'])
          assert(page.querySelector('a[href*="' + part + '"]'), part)
      }
      await document.fonts.ready
      await frame()
      await frame()
      assert(document.documentElement.scrollWidth <= innerWidth + 1, 'horizontal overflow')
      checked.push(route)
    }
  }
  return {width: innerWidth, checked}
})
