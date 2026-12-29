{
  const root = document.documentElement
  const body = document.body
  const deck = document.getElementById('deck')
  const flow = matchMedia('(max-width:900px),(max-height:480px)')
  const frames = [...deck.querySelectorAll('.s')].map((s, i) => {
    const f = document.createElement('div')
    f.className = 'f'
    f.id = `p${i + 1}`
    s.before(f)
    f.append(s)
    return f
  })
  const num = document.getElementById('num')
  const bar = document.querySelector('#prog i')
  let at = 0
  let wake = 0

  const go = (n) => {
    at = Math.max(0, Math.min(frames.length - 1, n))
    frames.forEach((f, i) => {
      f.classList.toggle('on', i === at)
      if (i !== at) f.querySelector('video')?.pause()
    })
    num.textContent = `${at + 1} / ${frames.length}`
    bar.style.width = `${((at + 1) / frames.length) * 100}%`
    if (!flow.matches) history.replaceState(null, '', `#${at + 1}`)
  }
  const fit = () => {
    root.style.setProperty('--k', Math.min(innerWidth / 1920, innerHeight / 1080))
    if (body.classList.contains('ov')) root.style.setProperty('--ok', frames[0].clientWidth / 1920)
  }
  const overview = (open) => {
    body.classList.toggle('ov', open)
    body.classList.toggle('present', !open)
    for (const f of frames) {
      if (open) f.tabIndex = 0
      else f.removeAttribute('tabindex')
    }
    fit()
    if (open) frames[at].scrollIntoView({ block: 'center' })
    else scrollTo(0, 0)
  }
  const full = () => (document.fullscreenElement ? document.exitFullscreen() : root.requestFullscreen?.())
  const isOv = () => body.classList.contains('ov')

  addEventListener('keydown', (e) => {
    if (flow.matches || e.ctrlKey || e.metaKey || e.altKey) return
    const k = e.key
    if (isOv()) {
      const i = frames.indexOf(document.activeElement)
      if (k === 'Enter' && i >= 0) { go(i); overview(false) }
      else if (k === 'Escape' || k === 'o') overview(false)
      return
    }
    const onControl = e.target.closest?.('video,button,a')
    if (onControl && (k === ' ' || k === 'Enter' || (onControl.tagName === 'VIDEO' && k.startsWith('Arrow')))) return
    if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(k)) go(at + 1)
    else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(k)) go(at - 1)
    else if (k === 'Home') go(0)
    else if (k === 'End') go(frames.length - 1)
    else if (k === 'f') full()
    else if (k === 'o') overview(true)
    else return
    e.preventDefault()
  })
  deck.addEventListener('click', (e) => {
    if (flow.matches || e.target.closest('video,a')) return
    if (isOv()) {
      const i = frames.indexOf(e.target.closest('.f'))
      if (i >= 0) { go(i); overview(false) }
    } else if (!String(getSelection())) go(at + (e.clientX < innerWidth * 0.25 ? -1 : 1))
  })
  let sx = 0
  addEventListener('touchstart', (e) => { sx = e.touches[0].clientX }, { passive: true })
  addEventListener('touchend', (e) => {
    const d = e.changedTouches[0].clientX - sx
    if (!flow.matches && !isOv() && Math.abs(d) > 60) go(at + (d < 0 ? 1 : -1))
  })
  addEventListener('pointermove', () => {
    body.classList.add('awake')
    clearTimeout(wake)
    wake = setTimeout(() => body.classList.remove('awake'), 2000)
  })
  document.getElementById('prev').onclick = () => go(at - 1)
  document.getElementById('next').onclick = () => go(at + 1)
  document.getElementById('ovb').onclick = () => overview(!isOv())
  document.getElementById('fs').onclick = full
  addEventListener('resize', fit)
  addEventListener('hashchange', () => go((parseInt(location.hash.slice(1), 10) || 1) - 1))

  body.classList.add('present')
  fit()
  go((parseInt(location.hash.slice(1), 10) || 1) - 1)
}
