import Photo from './Photo'
import Reveal from './Reveal'
import { team } from '../content'
import './Team.css'

export default function Team() {
  if (!team || team.length === 0) return null
  return (
    <section id="team" className="section team" aria-labelledby="team-title">
      <div className="container">
        <Reveal className="team__head">
          <p className="label">Our team</p>
          <h2 id="team-title" className="team__title">Meet the care team</h2>
        </Reveal>
        <ul className="team__grid">
          {team.map((m, i) => (
            <Reveal as="li" key={m.name} delay={i * 80} className="team__member">
              <div className="arch team__photo">
                <Photo name={m.photo} width={360} height={450} alt={`Portrait of ${m.name}`} />
              </div>
              <h3 className="team__name">{m.name}</h3>
              <p className="team__role">{m.role}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
