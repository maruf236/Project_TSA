// The animated background behind every page. It sits behind the content (z-index -10), cannot be clicked,
// and is hidden from screen readers. Add it once, inside the page frame (see AppLayout.jsx).
import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { themeForPath } from './themes.js'
import { SCENES } from './scenes.jsx'
import './backgrounds.css'

export default function PageBackground() {
  const { pathname } = useLocation()
  const theme = themeForPath(pathname)
  const Scene = SCENES[theme] || SCENES.calm
  const ref = useRef(null)

  // Gentle parallax: far layers follow the mouse a little, near layers a bit more.
  // Skipped on touch screens and for people who ask for less motion.
  useEffect(() => {
    const el = ref.current
    if (!el || typeof window.matchMedia !== 'function') return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !window.matchMedia('(pointer: fine)').matches) return undefined
    let frame = 0
    let nx = 0
    let ny = 0
    const apply = () => { frame = 0; el.style.setProperty('--px', nx.toFixed(3)); el.style.setProperty('--py', ny.toFixed(3)) }
    const onMove = (e) => { nx = (e.clientX / window.innerWidth) * 2 - 1; ny = (e.clientY / window.innerHeight) * 2 - 1; if (!frame) frame = requestAnimationFrame(apply) }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => { window.removeEventListener('pointermove', onMove); if (frame) cancelAnimationFrame(frame) }
  }, [theme])

  return (
    <div key={theme} ref={ref} className="pb-root" data-theme={theme} aria-hidden="true">
      <Scene />
    </div>
  )
}
