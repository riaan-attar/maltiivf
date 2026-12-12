import Reveal from './Reveal'
import Icon from './Icon'
import { approach } from '../content'
import './Approach.css'

const itemIcons = ['heart', 'shield', 'handheart']

export default function Approach() {
  return (
    <section id="approach" className="appr" aria-labelledby="appr-title">
      <svg className="appr__leaf" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
        <path d="M190 190C120 190 40 150 22 70 70 60 150 80 190 190Z" fill="#e7a3bf" />
        <path d="M190 190C170 130 160 70 180 10 200 60 200 130 190 190Z" fill="#e7a3bf" />
        <path d="M190 190C140 160 80 120 50 80" stroke="#c97c9c" strokeWidth="1.2" fill="none" />
      </svg>

      <div className="appr__grid container">
        <Reveal className="appr__head">
          <h2 id="appr-title" className="appr__title">{approach.eyebrow}</h2>
          <p className="appr__sub">{approach.title}</p>
          <span className="appr__rule" aria-hidden="true" />
        </Reveal>

        <ul className="appr__list">
          {approach.items.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 90} className="appr__item">
              <Icon name={itemIcons[i]} size={44} strokeWidth={1.3} className="appr__icon" />
              <h3 className="appr__item-title">{item.title}</h3>
              <p className="appr__text">{item.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
