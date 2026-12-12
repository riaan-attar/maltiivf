import { useId, useState } from 'react'
import Icon from './Icon'
import Reveal from './Reveal'
import { faqs } from '../content'
import './Faq.css'

export default function Faq() {
  const [open, setOpen] = useState(() => new Set([0]))
  const baseId = useId()

  const toggle = (i) =>
    setOpen((prev) => {
      const next = new Set(prev)
      if (next.has(i)) next.delete(i)
      else next.add(i)
      return next
    })

  return (
    <section id="faqs" className="section faq" aria-labelledby="faq-title">
      <div className="container">
        <Reveal>
          <h2 id="faq-title" className="faq__title">{faqs.title}</h2>
        </Reveal>

        <Reveal className="faq__list" delay={100}>
          {faqs.items.map((item, i) => {
            const isOpen = open.has(i)
            const btnId = `${baseId}-q${i}`
            const panelId = `${baseId}-a${i}`
            return (
              <div key={item.q} className={`faq__item ${isOpen ? 'is-open' : ''}`}>
                <h3 className="faq__q">
                  <button
                    type="button"
                    id={btnId}
                    className="faq__btn"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(i)}
                  >
                    <span className="faq__q-text">{item.q}</span>
                    <Icon name="chevron" size={20} strokeWidth={1.8} className="faq__chev" />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className="faq__panel"
                  inert={!isOpen}
                >
                  <div className="faq__panel-inner">
                    <p className="faq__a">{item.a}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </Reveal>
      </div>
    </section>
  )
}
