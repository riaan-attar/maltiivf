import Photo from './Photo'
import Icon from './Icon'
import Reveal from './Reveal'
import { about } from '../content'
import './About.css'

// Wraps the first occurrence of `phrase` in <em>; returns plain text if it is not found.
function emphasise(text, phrase) {
  const i = text.indexOf(phrase)
  if (i === -1) return text
  return (
    <>
      {text.slice(0, i)}
      <em>{phrase}</em>
      {text.slice(i + phrase.length)}
    </>
  )
}

export default function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <div className="about__grid container">
        <Reveal className="about__copy">
          <svg className="about__leaf" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
            <path d="M14 108C40 86 62 60 104 14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M40 82c-14-2-26-12-30-28 16 0 28 9 30 28Z" />
            <path d="M58 62c-15-4-25-16-26-32 16 2 27 13 26 32Z" />
            <path d="M76 42c-13-6-20-19-18-34 15 5 22 18 18 34Z" />
            <path d="M46 78c4-15 17-25 33-25-2 16-15 26-33 25Z" />
            <path d="M66 58c5-14 18-22 34-20-4 15-17 23-34 20Z" />
          </svg>
          <h2 id="about-title" className="about__title">{emphasise(about.title, 'listening')}</h2>
          <p className="about__body">{about.body}</p>
          <a href="#care" className="btn btn-primary about__cta">
            Know more <Icon name="arrow" size={18} />
          </a>
        </Reveal>

        <Reveal className="about__media" delay={120}>
          <Photo name="lounge" width={980} height={462} alt="A calm clinic lounge with soft armchairs and flowers" />
        </Reveal>
      </div>
    </section>
  )
}
