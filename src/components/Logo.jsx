import './Logo.css'

export default function Logo({ tone = 'dark' }) {
  return (
    <a href="#top" className={`logo logo--${tone}`} aria-label="Malti Mother Care, back to top">
      <span className="logo__word">
        malti
        <svg className="logo__heart" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2Z" />
        </svg>
      </span>
      <span className="logo__sub">Mother Care</span>
    </a>
  )
}
