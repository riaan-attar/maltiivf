import { useEffect, useState } from 'react'
import Icon from './Icon'
import './MobileBar.css'

export default function MobileBar() {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    document.body.classList.add('has-mobile-bar')
    return () => document.body.classList.remove('has-mobile-bar')
  }, [])

  useEffect(() => {
    const target = document.getElementById('contact')
    if (!target || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => setHidden(e.isIntersecting))
    io.observe(target)
    return () => io.disconnect()
  }, [])

  return (
    <div className={`mbar ${hidden ? 'is-hidden' : ''}`} aria-hidden={hidden || undefined}>
      <a href="#contact" className="btn btn-primary mbar__btn" tabIndex={hidden ? -1 : undefined}>
        Book a consultation <Icon name="arrow" size={18} />
      </a>
    </div>
  )
}
