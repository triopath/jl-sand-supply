import Words from './Words'
import { RATE_FACTORS, RATE_ROWS } from '../data'
import { waRate, PHONE } from '../lib/contact'

export default function Rates() {
  return (
    <section id="rates" className="sec light">
      <div className="wrap rates">
        <div className="rates-intro">
          <p className="kicker dark" data-reveal>
            <span className="dot" /> Today’s rates
          </p>
          <Words text="We do not print prices. They would be wrong by tomorrow." />
          <p className="lead" data-reveal>
            Rates move daily with quarry supply. Call or WhatsApp and you get today’s confirmed rate, not an
            out-of-date number.
          </p>
          <h4 data-reveal>What the rate depends on</h4>
          <ul className="chips dark" data-reveal>
            {RATE_FACTORS.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <p className="note" data-reveal>
            Bulk rates for 5 or more loads. Project pricing for large orders. Call {PHONE} for a custom quote.
          </p>
        </div>

        <div className="rates-list">
          {RATE_ROWS.map((g) => (
            <div key={g.group} data-reveal>
              <h3>{g.group}</h3>
              <ul>
                {g.items.map((it) => (
                  <li key={it.name}>
                    <div>
                      <b>{it.name}</b>
                      <small>{it.unit}</small>
                    </div>
                    <a href={waRate(it.name)} target="_blank" rel="noreferrer">
                      Get rate →
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
