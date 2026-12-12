import Reveal from './Reveal'
import { stories } from '../content'
import './Stories.css'

export default function Stories() {
  if (!stories || stories.length === 0) return null
  return (
    <section id="stories" className="section stories" aria-labelledby="stories-title">
      <div className="container">
        <Reveal>
          <p className="label">Stories</p>
          <h2 id="stories-title" className="stories__title">In their words</h2>
        </Reveal>
        <ul className="stories__list">
          {stories.map((s, i) => (
            <Reveal as="li" key={s.name + i} delay={i * 80} className="stories__item">
              <figure>
                <blockquote className="stories__quote"><p>{s.quote}</p></blockquote>
                <figcaption className="stories__name">{s.name}</figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
