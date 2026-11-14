// The HUD's manners: night glass, first-visit whispers, stillness, a mote of light under each tap.
// Adapt: `night.k` (0 day … 1 night), `controls` (OrbitControls), `renderer`, `t()` (i18n, or identity),
// the body classes that mean "busy", and the hint texts. Call ui.welcome() when the loading gate lifts
// and ui.step() once per frame.
export function createHudManners({ renderer, controls, night, t = s => s, hints, isBusy = () => false }){
  const B = document.body, whisperEl = document.getElementById('whisper'), QS = new URLSearchParams(location.search)
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  const busy = () => B.matches('.loading, .reading, .editing, .walking, .touring, .steering') || !!document.querySelector('#pop.open') || isBusy()
  let isNight = null, last = performance.now(), queue = [], timer = 0

  // whispers: one line at a time; a busy HUD skips the line rather than delaying it into an unrelated moment
  const say = (text, ms) => { whisperEl.textContent = t(text); whisperEl.classList.add('show'); clearTimeout(timer); timer = setTimeout(next, ms) }
  const next = () => { whisperEl.classList.remove('show'); clearTimeout(timer); const n = queue.shift()
    if (!n){ try { localStorage.setItem('app.seen', '1') } catch {} return }
    timer = setTimeout(() => busy() ? next() : say(n[0], n[1]), 1300) }
  function welcome(){
    let seen = false; try { seen = !!localStorage.getItem('app.seen') } catch {}
    if (seen || QS.has('silent') && !QS.has('whisper')) return            // capture runs stay clean; ?whisper forces them
    queue = hints.map(h => [h, 6500]); queue[0][1] = 7000                  // e.g. ['drag to look around · scroll to drift closer', 'the book on the deck is yours to open', …]
    const total = queue.length; timer = setTimeout(next, 1600)
    controls.addEventListener('start', function got(){ controls.removeEventListener('start', got)   // the visitor dragged: the first hint has done its job
      if (whisperEl.classList.contains('show') && queue.length === total - 1){ clearTimeout(timer); timer = setTimeout(next, 1400) } })
  }

  // stillness: any input wakes the HUD (capture + passive: it must see events other handlers stop, and never block scrolling)
  const wake = () => { last = performance.now(); if (B.classList.contains('admire')) B.classList.remove('admire') }
  for (const ev of ['pointermove', 'pointerdown', 'keydown', 'wheel', 'touchstart']) addEventListener(ev, wake, { capture:true, passive:true })

  // a mote of light where a tap (not a drag) lands on the scene
  let down = null
  renderer.domElement.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY, performance.now()] })
  renderer.domElement.addEventListener('pointerup', e => { if (!down || calm || document.pointerLockElement) return
    const [x, y, at] = down; down = null; if (Math.hypot(e.clientX - x, e.clientY - y) > 6 || performance.now() - at > 450) return
    const sp = document.createElement('i'); sp.className = 'spark'; sp.style.left = e.clientX + 'px'; sp.style.top = e.clientY + 'px'
    B.appendChild(sp); setTimeout(() => sp.remove(), 850) })

  function step(){                                                         // once per frame; touches the DOM only when something changes
    const n = night.k > .5
    if (n !== isNight){ isNight = n; B.classList.toggle('night', n); document.querySelector('meta[name=theme-color]')?.setAttribute('content', n ? '#0b1430' : '#1d3a3c') }
    if (!B.classList.contains('admire') && performance.now() - last > 28000 && !busy()) B.classList.add('admire')
  }
  return { welcome, step, say, wake }
}

// A glass popover standing in for a native <select>: the select stays hidden as the state holder, so nothing downstream changes.
export function wirePopover({ select, button, pop, dock }){
  const open = on => { pop.classList.toggle('open', on); dock.classList.toggle('popped', on); button.setAttribute('aria-expanded', on) }
  pop.querySelectorAll('button').forEach(b => { b.setAttribute('aria-checked', b.dataset.q === select.value)
    b.onclick = () => { if (b.dataset.q === select.value) return open(false); select.value = b.dataset.q; select.onchange() } })
  button.onclick = e => { e.stopPropagation(); open(!pop.classList.contains('open')) }
  pop.addEventListener('pointerdown', e => e.stopPropagation())            // a tap inside must not reach the canvas
  addEventListener('pointerdown', e => { if (pop.classList.contains('open') && !button.contains(e.target)) open(false) })
  addEventListener('keydown', e => { if (e.key === 'Escape') open(false) })
}

// Arriving, in the gate's enter handler:  body.classList.add('entering'); setTimeout(() => body.classList.remove('entering'), 3200)
