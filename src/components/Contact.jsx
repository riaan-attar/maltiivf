import Photo from './Photo'
import Icon from './Icon'
import Reveal from './Reveal'
import { closing, contact } from '../content'
import './Contact.css'

function HeartLine() {
  return (
    <svg className="contact__heart" viewBox="0 0 120 80" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M2 74c14-2 26-8 36-18 9-9 14-18 12-26-2-7-9-11-15-9-6 2-9 8-7 14 3 9 14 16 26 22 12-8 24-18 27-29 2-8-2-15-9-16-7-1-13 4-15 11"
        stroke="rgba(255,255,255,.75)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"
      />
      <path d="M60 37c8 9 22 15 40 18 7 1 13 1 18 0" stroke="rgba(255,255,255,.5)" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  )
}

export default function Contact() {
  const tel = contact.phone ? contact.phone.replace(/[^\d+]/g, '') : ''
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="container">
        <Reveal className="contact__band">
          <div className="contact__body">
            <HeartLine />
            <div className="contact__copy">
              <h2 id="contact-title" className="contact__title">{closing.title}</h2>
              <div className="contact__actions">
                <a href={contact.instagram.url} target="_blank" rel="noopener noreferrer" className="btn btn-cream contact__cta">
                  Get in touch <Icon name="arrow" size={18} />
                  <span className="sr-only"> on Instagram (opens in a new tab)</span>
                </a>
                {contact.phone && (
                  <a href={`tel:${tel}`} className="contact__line">
                    <Icon name="phone" size={18} />
                    {contact.phone}
                  </a>
                )}
                {contact.address && (
                  <p className="contact__line">
                    <Icon name="pin" size={18} />
                    <span>{contact.address}</span>
                  </p>
                )}
              </div>
            </div>
          </div>
          <div className="contact__media">
            <Photo name="hands" width={450} height={295} className="contact__img" alt="Two hands gently held together" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
