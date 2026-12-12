import { useEffect, useRef, useState } from 'react'

// Fade-up on scroll. Shows immediately when reduced motion is on or IntersectionObserver is missing.
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window),
  )
  useEffect(() => {
    const el = ref.current
    if (shown) return
    // Never leave content hidden: show if already on screen, and always after a short safety delay.
    if (el.getBoundingClientRect().top < window.innerHeight) { const t = setTimeout(() => setShown(true), 0); return () => clearTimeout(t) }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect() } }, { rootMargin: '0px 0px 15% 0px' })
    io.observe(el)
    const safety = setTimeout(() => setShown(true), 2500)
    return () => { io.disconnect(); clearTimeout(safety) }
  }, [shown])
  return (
    <Tag ref={ref} className={`reveal ${shown ? 'is-in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  )
}
