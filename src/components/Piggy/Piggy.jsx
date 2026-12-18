import { useEffect, useRef, useState } from 'react'
import { asset } from '../../utils/asset'
import css from './Piggy.module.css'

// The poster remains the accessible button's artwork until WebGL paints a frame.
export default function Piggy({ pet, resting = false }) {
  const host = useRef(null)
  const engine = useRef(null)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const el = host.current
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let disposed = false, visible = false, loading = false
    async function reconcile() {
      const active = visible && !document.hidden && !reduced.matches && (resting || window.scrollY < innerHeight*.82)
      if (reduced.matches) setReady(false)
      if (engine.current) {
        engine.current.run(active)
        if (active) setReady(true)
      } else if (active && !loading) {
        loading = true
        try {
          if (!window.WebGL2RenderingContext) return
          const { mount } = await import('./scene')
          if (disposed) return
          const scene = await mount(el, resting)
          if (disposed) return scene.dispose()
          engine.current = scene
          reconcile()
        } catch (error) {
          console.warn('Using the still Piggy illustration', error)
        }
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      reconcile()
    })
    // The sticky hero stays intersecting even when covered by Work.
    let covered = false
    function checkScroll() {
      const next = window.scrollY >= innerHeight * .82
      if (next === covered) return
      covered = next
      reconcile()
    }
    observer.observe(el)
    checkScroll()
    if (!resting) window.addEventListener('scroll', checkScroll, { passive:true })
    window.addEventListener('resize', checkScroll)
    reduced.addEventListener('change', reconcile)
    document.addEventListener('visibilitychange', reconcile)
    return () => {
      disposed = true
      observer.disconnect()
      window.removeEventListener('resize', checkScroll)
      window.removeEventListener('scroll', checkScroll)
      reduced.removeEventListener('change', reconcile)
      document.removeEventListener('visibilitychange', reconcile)
      engine.current?.dispose()
      engine.current = null
    }
  }, [resting])
  useEffect(() => { if (pet) engine.current?.pet() }, [pet])
  return <span className={css.stage} aria-hidden="true" data-ready={ready}>
    <img alt="" loading={resting ? 'lazy' : 'eager'} src={asset('companion/' + (resting ? 'loaf' : 'sit') + '.png')} />
    <span ref={host} />
  </span>
}
