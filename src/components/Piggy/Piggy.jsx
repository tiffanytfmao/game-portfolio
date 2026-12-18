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
      const active = visible && !document.hidden && !reduced.matches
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
    observer.observe(el)
    reduced.addEventListener('change', reconcile)
    document.addEventListener('visibilitychange', reconcile)
    return () => {
      disposed = true
      observer.disconnect()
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
