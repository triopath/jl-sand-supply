import { useState } from 'react'
import Words from './Words'
import { FAQS } from '../data'

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="sec sand">
      <div className="wrap faq">
        <div>
          <p className="kicker dark" data-reveal>
            <span className="dot" /> FAQ
          </p>
          <Words text="Questions we hear every day." />
          <p className="lead" data-reveal>
            For today’s prices, call or WhatsApp us directly.
          </p>
        </div>
        <ul>
          {FAQS.map((f, i) => (
            <li key={f.q} className={open === i ? 'open' : ''}>
              <button aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
                <span>{f.q}</span>
                <i aria-hidden="true" />
              </button>
              <div className="ans">
                <p>{f.a}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
