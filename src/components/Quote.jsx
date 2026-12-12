import Photo from './Photo'
import Reveal from './Reveal'
import { quote } from '../content'
import './Quote.css'

export default function Quote() {
  const [first, second] = quote.lines
  return (
    <section className="quote" aria-label="Our promise">
      <div className="quote__bg">
        <Photo name="sunset" width={1584} height={356} alt="" />
      </div>

      <div className="quote__inner">
        <Reveal className="quote__body">
          <blockquote className="quote__text">
            <p>{first}</p>
            <p>{second}</p>
          </blockquote>
          <svg className="quote__squiggle" viewBox="0 0 240 30" fill="none" aria-hidden="true" focusable="false">
            <path
              d="M4 24C60 27 120 26 175 22C165 14 162 6 169 5C173 4.5 175 8 175 10C175 8 177 4.5 181 5C188 6 185 14 175 22C195 20 220 17 236 12"
              stroke="rgba(255,255,255,.8)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </Reveal>
      </div>
    </section>
  )
}
