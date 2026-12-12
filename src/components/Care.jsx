import Icon from './Icon'
import Reveal from './Reveal'
import { care } from '../content'
import './Care.css'

const icons = ['stethoscope', 'dish', 'clipboard', 'handheart']

export default function Care() {
  return (
    <section id="care" className="care" aria-labelledby="care-title">
      <div className="container">
        <h2 id="care-title" className="sr-only">{care.eyebrow}</h2>
        <ul className="care__list">
          {care.items.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 80} className="care__item">
              <a href="#contact" className="care__card" aria-label={`Ask about ${item.title}`}>
                <Icon name={icons[i]} size={48} strokeWidth={1.2} className="care__icon" />
                <h3 className="care__name">{item.title}</h3>
                <p className="care__text">{item.text}</p>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
