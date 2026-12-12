import Reveal from './Reveal'
import Icon from './Icon'
import { steps } from '../content'
import './HowItWorks.css'

const stepIcons = ['chat', 'user', 'calendar', 'heart']

export default function HowItWorks() {
  return (
    <section id="journey" className="how" aria-labelledby="how-title">
      <div className="container">
        <Reveal>
          <h2 id="how-title" className="how__title">{steps.title}</h2>
        </Reveal>

        <ol className="how__list">
          {steps.items.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 90} className="how__step">
              <span className="how__badge">
                <Icon name={stepIcons[i]} size={40} strokeWidth={1.3} />
              </span>
              <h3 className="how__step-title">{s.title}</h3>
              <p className="how__text">{s.text}</p>
              {i < steps.items.length - 1 && (
                <span className="how__arrow" aria-hidden="true">
                  <Icon name="arrow" size={26} strokeWidth={1.4} />
                </span>
              )}
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
