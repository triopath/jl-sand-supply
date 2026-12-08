import { lazy, Suspense, useState } from 'react'
import Words from './Words'
import { MATERIALS } from '../data'
import { tel, waRate } from '../lib/contact'
import { useInView } from '../lib/useInView'

const Pile = lazy(() => import('./Pile'))

export default function Materials() {
  const [i, setI] = useState(0)
  const [ref, inView, seen] = useInView<HTMLDivElement>()
  const m = MATERIALS[i]

  return (
    <section id="materials" className="sec dark">
      <div className="wrap">
        <p className="kicker" data-reveal>
          <span className="dot" /> Our materials
        </p>
        <Words text="Five materials. Every stage of the build." />

        <div className="mat-grid">
          <div className="mat-stage" ref={ref} data-reveal>
            {seen && (
              <Suspense fallback={<div className="mat-loading">Loading 3D…</div>}>
                <Pile kind={m.id} active={inView} />
              </Suspense>
            )}
            <span className="drag-hint">Drag to rotate</span>
          </div>

          <div className="mat-info">
            <div className="mat-tabs" role="tablist" aria-label="Materials">
              {MATERIALS.map((x, k) => (
                <button
                  key={x.id}
                  role="tab"
                  aria-selected={k === i}
                  className={k === i ? 'on' : ''}
                  onClick={() => setI(k)}
                >
                  <span>{String(k + 1).padStart(2, '0')}</span>
                  {x.short}
                </button>
              ))}
            </div>

            <div className="mat-body" key={m.id}>
              <h3>{m.name}</h3>
              <p className="mat-tag">{m.tagline}</p>
              <p>{m.desc}</p>
              <h4>Grades and sizes</h4>
              <ul className="chips">
                {m.grades.map((g) => (
                  <li key={g}>{g}</li>
                ))}
              </ul>
              <h4>Used for</h4>
              <p className="mat-uses">{m.uses}</p>
              <div className="btn-row">
                <a className="btn btn-brick" href={waRate(m.rateLabel)} target="_blank" rel="noreferrer">
                  Get today’s rate
                </a>
                <a className="btn btn-line" href={tel}>
                  Call
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
