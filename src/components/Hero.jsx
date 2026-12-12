import Photo from './Photo'
import Icon from './Icon'
import Reveal from './Reveal'
import { hero } from '../content'
import './Hero.css'

const principleIcons = ['heart', 'handheart', 'lotus']

export default function Hero() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__photo">
          <Photo name="hero" eager width={1155} height={757} alt="A couple smiling as they talk with a doctor in a bright consultation room" />
        </div>

        <div className="hero__inner container">
          <Reveal className="hero__copy">
            <h1 id="hero-title" className="hero__title">
              {hero.titleStart} <em>{hero.titleEm}</em>
            </h1>
            <p className="hero__sub">{hero.sub}</p>
            <div className="hero__actions">
              <a href="#contact" className="btn btn-primary">
                Book a consultation <Icon name="arrow" size={18} />
              </a>
              <a href="#care" className="btn btn-outline">Explore our care</a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="trust" aria-label="What we stand for">
        <ul className="trust__list container">
          {hero.principles.map((p, i) => (
            <li key={p} className="trust__item">
              <Icon name={principleIcons[i]} size={36} strokeWidth={1.3} className="trust__icon" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
