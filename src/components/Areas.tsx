import { useMemo, useState } from 'react'
import Words from './Words'
import { AREAS } from '../data'
import { wa, tel } from '../lib/contact'

function Row({ items, reverse }: { items: string[]; reverse?: boolean }) {
  const loop = [...items, ...items]
  return (
    <div className="area-row" aria-hidden="true">
      <div className={`area-track ${reverse ? 'rev' : ''}`}>
        {loop.map((a, i) => (
          <span key={i}>
            {a}
            <i />
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Areas() {
  const [q, setQ] = useState('')
  const term = q.trim().toLowerCase()
  const matches = useMemo(() => (term ? AREAS.filter((a) => a.toLowerCase().includes(term)) : []), [term])
  const half = Math.ceil(AREAS.length / 2)

  return (
    <section id="areas" className="sec dark areas-sec">
      <div className="wrap areas-head">
        <div>
          <p className="kicker" data-reveal>
            <span className="dot" /> Service areas
          </p>
          <Words text="All Hyderabad covered." />
          <p className="lead" data-reveal>
            Delivery across Hyderabad, Secunderabad, Cyberabad and nearby areas, 268 localities in all.
          </p>
        </div>

        <div className="area-check" data-reveal>
          <label className="search">
            <span>Check your area</span>
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Type your locality, e.g. Kondapur" />
          </label>
          <p className="area-status" aria-live="polite">
            {term === '' ? (
              'Search to confirm we deliver to you.'
            ) : matches.length > 0 ? (
              <>✓ Yes, we deliver to {matches.length === 1 ? matches[0] : 'these areas'}.</>
            ) : (
              <>Not in our quick list, but we cover 268 localities. Message us your area to confirm.</>
            )}
          </p>
          {matches.length > 0 && (
            <ul className="area-wall">
              {matches.slice(0, 12).map((a) => (
                <li key={a}>
                  <button onClick={() => setQ(a)}>{a}</button>
                </li>
              ))}
            </ul>
          )}
          <div className="btn-row">
            <a className="btn btn-brick" href={wa(`Hi JL Sand Suppliers, do you deliver to ${q || 'my area'}?`)} target="_blank" rel="noreferrer">
              Confirm on WhatsApp
            </a>
            <a className="btn btn-line" href={tel}>
              Call 7674934373
            </a>
          </div>
        </div>
      </div>

      <div className="area-rows">
        <Row items={AREAS.slice(0, half)} />
        <Row items={AREAS.slice(half)} reverse />
      </div>
    </section>
  )
}
