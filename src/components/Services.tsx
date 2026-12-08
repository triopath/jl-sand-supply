import Words from './Words'
import { APPLICATIONS, SERVICES } from '../data'

export default function Services() {
  const loop = [...APPLICATIONS, ...APPLICATIONS]
  return (
    <section id="services" className="sec sand">
      <div className="wrap">
        <p className="kicker dark" data-reveal>
          <span className="dot" /> Services
        </p>
        <Words text="From one lorry for your home to a fleet for your project." />
        <ul className="svc" data-reveal>
          {SERVICES.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
      <div className="marquee" aria-label="Where our materials are used">
        <div className="marquee-track">
          {loop.map((a, i) => (
            <span key={i}>
              {a}
              <i />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
