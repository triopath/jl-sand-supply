import Words from './Words'
import { AGG_SIZES, BRICKS, JOBS } from '../data'
import { waRate } from '../lib/contact'

export default function Guide() {
  return (
    <section id="guide" className="sec sand">
      <div className="wrap">
        <p className="kicker dark" data-reveal>
          <span className="dot" /> Material guide
        </p>
        <Words text="Know what to order before you call." />

        <div className="guide-grid">
          <div className="guide-card wide" data-reveal>
            <h3>Pick by job</h3>
            <div className="table" role="table">
              <div className="tr th" role="row">
                <span>Job</span>
                <span>Sand</span>
                <span>Aggregate</span>
              </div>
              {JOBS.map((j) => (
                <div className="tr" role="row" key={j.job}>
                  <span>{j.job}</span>
                  <span>{j.sand}</span>
                  <span>{j.agg}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="guide-card" data-reveal data-delay="0.08">
            <h3>Aggregate sizes</h3>
            <p className="note">Crushed granite, washed and graded to IS 383.</p>
            <ul className="rows">
              {AGG_SIZES.map((a) => (
                <li key={a.size}>
                  <b>{a.size}</b>
                  <span>{a.uses}</span>
                </li>
              ))}
            </ul>
            <a className="link" href={waRate('aggregate')} target="_blank" rel="noreferrer">
              Request today’s aggregate rate →
            </a>
          </div>

          <div className="guide-card" data-reveal data-delay="0.16">
            <h3>Red bricks</h3>
            <p className="note">Karimnagar clay bricks, delivered by lorry.</p>
            <ul className="rows">
              {BRICKS.map((b) => (
                <li key={b.name}>
                  <b>
                    {b.name} <em>{b.grade}</em>
                  </b>
                  <span>{b.uses}</span>
                </li>
              ))}
            </ul>
            <a className="link" href={waRate('red bricks (per 1,000)')} target="_blank" rel="noreferrer">
              Request today’s brick rate →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
