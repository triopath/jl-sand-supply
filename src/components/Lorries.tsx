import { lazy, Suspense, useState } from 'react'
import Words from './Words'
import { LORRIES, WHY } from '../data'
import { tel, wa } from '../lib/contact'
import { useInView } from '../lib/useInView'

const LorryScene = lazy(() => import('./LorryScene'))

export default function Lorries() {
  const [i, setI] = useState(1)
  const [tip, setTip] = useState(false)
  const [ref, inView, seen] = useInView<HTMLDivElement>()
  const l = LORRIES[i]

  return (
    <section id="lorries" className="sec light">
      <div className="wrap">
        <p className="kicker dark" data-reveal>
          <span className="dot" /> Lorry delivery
        </p>
        <Words text="Pick the lorry that fits your site." />
        <p className="lead" data-reveal>
          Same-day and next-day delivery for sand, aggregate and bricks. Choose one lorry for a house, or schedule
          several for a larger project. Select a size to see it loaded.
        </p>

        <div className="lorry-grid">
          <div className="lorry-stage" ref={ref} data-reveal>
            {seen && (
              <Suspense fallback={<div className="mat-loading">Loading 3D…</div>}>
                <LorryScene idx={i} active={inView} tip={tip} />
              </Suspense>
            )}
            <button className="tip-btn" onClick={() => setTip(!tip)} aria-pressed={tip}>
              {tip ? 'Reset load' : 'Tip the load'}
            </button>
            <div className="stage-cap">
              <small>{l.name}</small>
              <strong>{l.cft}</strong>
            </div>
            <span className="drag-hint">Drag to rotate</span>
          </div>

          <ul className="lorry-pick" role="tablist" aria-label="Lorry sizes">
            {LORRIES.map((x, k) => (
              <li key={x.name} data-reveal data-delay={String(k * 0.08)}>
                <button
                  role="tab"
                  aria-selected={k === i}
                  className={k === i ? 'on' : ''}
                  onClick={() => {
                    setI(k)
                    setTip(false)
                  }}
                >
                  <span className="lp-n">{String(k + 1).padStart(2, '0')}</span>
                  <span className="lp-t">
                    <b>{x.name}</b>
                    <small>{x.note}</small>
                    <span className="bar">
                      <i style={{ width: `${(x.max / 200) * 100}%` }} />
                    </span>
                  </span>
                  <span className="lp-c">{x.cft}</span>
                </button>
              </li>
            ))}
            <li className="lorry-actions">
              <a className="btn btn-ink" href={wa(`Hi JL Sand Suppliers, I would like to book a ${l.name}.`)} target="_blank" rel="noreferrer">
                Book the {l.name.toLowerCase()}
              </a>
              <a className="btn btn-outline" href={tel}>
                Call 7674934373
              </a>
            </li>
          </ul>
        </div>

        <div className="why">
          <Words as="h3" text="Why builders keep calling us back" />
          <ul>
            {WHY.map((w, k) => (
              <li key={w.t} data-reveal data-delay={String((k % 3) * 0.08)}>
                <span>{String(k + 1).padStart(2, '0')}</span>
                <h4>{w.t}</h4>
                <p>{w.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
