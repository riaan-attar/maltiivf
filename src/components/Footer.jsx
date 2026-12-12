import Logo from './Logo'
import Icon from './Icon'
import { site, contact } from '../content'
import './Footer.css'

export default function Footer() {
  const tel = contact.phone ? contact.phone.replace(/[^\d+]/g, '') : ''
  return (
    <footer className="ftr">
      <div className="ftr__main container">
        <div className="ftr__brand"><Logo /></div>
        <span className="ftr__divider" aria-hidden="true" />
        <p className="ftr__tagline">{site.tagline}</p>
        <span className="ftr__divider" aria-hidden="true" />
        <ul className="ftr__contact">
          {contact.address && (
            <li className="ftr__item">
              <Icon name="pin" size={20} className="ftr__icon" />
              <span>{contact.address}</span>
            </li>
          )}
          {contact.phone && (
            <li>
              <a href={`tel:${tel}`} className="ftr__item ftr__link">
                <Icon name="phone" size={20} className="ftr__icon" />
                {contact.phone}
              </a>
            </li>
          )}
          <li>
            <a href={contact.instagram.url} target="_blank" rel="noopener noreferrer" className="ftr__item ftr__link">
              <Icon name="instagram" size={20} className="ftr__icon" />
              {contact.instagram.handle}
              <span className="sr-only"> on Instagram (opens in a new tab)</span>
            </a>
          </li>
        </ul>
      </div>
      <div className="ftr__bar">
        <p className="container">© 2026 {site.name}</p>
      </div>
    </footer>
  )
}
