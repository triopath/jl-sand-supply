import { lazy, Suspense, useMemo, useState } from 'react'
import Words from './Words'
import { wa } from '../lib/contact'
import { useInView } from '../lib/useInView'

const CalcPile = lazy(() => import('./CalcPile'))

/** Same geometry as CalcPile: conical heap at 34° angle of repose. */
const heapDims = (cft: number) => {
  const r = Math.cbrt(Math.max(cft, 0.5) / ((Math.PI / 3) * 0.675))
  return { w: 2 * r, h: 0.675 * r }
}

type Mode = 'slab' | 'plaster'

const MIXES: Record<string, { label: string; s: number; a: number }> = {
  m20: { label: 'M20 (1 : 1.5 : 3), slabs and beams', s: 1.5, a: 3 },
  m15: { label: 'M15 (1 : 2 : 4), general RCC', s: 2, a: 4 },
  m10: { label: 'M10 (1 : 3 : 6), PCC and foundations', s: 3, a: 6 },
}
const PLASTER: Record<string, { label: string; s: number }> = {
  p4: { label: '1 : 4 (internal walls and ceilings)', s: 4 },
  p6: { label: '1 : 6 (external and rough work)', s: 6 },
}

const n = (v: string) => Math.max(0, parseFloat(v) || 0)
const fmt = (v: number) => (v < 10 ? v.toFixed(1) : Math.round(v).toString())

export default function Calculator() {
  const [mode, setMode] = useState<Mode>('slab')
  const [l, setL] = useState('20')
  const [w, setW] = useState('15')
  const [t, setT] = useState('5')
  const [mix, setMix] = useState('m20')
  const [pmm, setPmm] = useState('12')
  const [pmix, setPmix] = useState('p4')

  const r = useMemo(() => {
    const L = n(l)
    const W = n(w)
    const waste = 1.05
    if (mode === 'slab') {
      const wet = L * W * (n(t) / 12)
      const dry = wet * 1.54
      const m = MIXES[mix]
      const sum = 1 + m.s + m.a
      return { sand: dry * (m.s / sum) * waste, agg: dry * (m.a / sum) * waste, vol: wet }
    }
    const wet = L * W * (n(pmm) / 304.8)
    const dry = wet * 1.27
    const m = PLASTER[pmix]
    return { sand: dry * (m.s / (1 + m.s)) * waste, agg: 0, vol: wet }
  }, [mode, l, w, t, mix, pmm, pmix])

  const [vref, vIn, vSeen] = useInView<HTMLDivElement>()
  const dims = heapDims(r.sand)
  const loads10 = r.sand / 90
  const loads14 = r.sand / 135
  const msg =
    mode === 'slab'
      ? `Hi JL Sand Suppliers, I used your calculator for a slab of ${l} x ${w} ft, ${t} in thick (${MIXES[mix].label}). Estimate: about ${fmt(r.sand)} CFT sand and ${fmt(r.agg)} CFT 20mm aggregate. Please quote.`
      : `Hi JL Sand Suppliers, I used your calculator for plastering ${l} x ${w} ft at ${pmm} mm (${PLASTER[pmix].label}). Estimate: about ${fmt(r.sand)} CFT sand. Please quote.`

  return (
    <section id="calculator" className="sec dark">
      <div className="wrap">
        <p className="kicker" data-reveal>
          <span className="dot" /> Quantity calculator
        </p>
        <Words text="How much sand and aggregate will you need?" />
        <p className="lead" data-reveal>
          A planning estimate from your dimensions. It includes 5% wastage. Confirm the final quantity with us before
          ordering.
        </p>

        <div className="calc" data-reveal>
          <div className="calc-form">
            <div className="seg" role="tablist">
              <button className={mode === 'slab' ? 'on' : ''} onClick={() => setMode('slab')} role="tab" aria-selected={mode === 'slab'}>
                Slab, beam, PCC
              </button>
              <button className={mode === 'plaster' ? 'on' : ''} onClick={() => setMode('plaster')} role="tab" aria-selected={mode === 'plaster'}>
                Plastering
              </button>
            </div>

            <div className="fields">
              <label>
                {mode === 'slab' ? 'Length (ft)' : 'Wall length (ft)'}
                <input inputMode="decimal" value={l} onChange={(e) => setL(e.target.value)} />
              </label>
              <label>
                {mode === 'slab' ? 'Width (ft)' : 'Wall height (ft)'}
                <input inputMode="decimal" value={w} onChange={(e) => setW(e.target.value)} />
              </label>
              {mode === 'slab' ? (
                <label>
                  Thickness (inches)
                  <input inputMode="decimal" value={t} onChange={(e) => setT(e.target.value)} />
                </label>
              ) : (
                <label>
                  Plaster thickness (mm)
                  <input inputMode="decimal" value={pmm} onChange={(e) => setPmm(e.target.value)} />
                </label>
              )}
              <label>
                Mix
                {mode === 'slab' ? (
                  <select value={mix} onChange={(e) => setMix(e.target.value)}>
                    {Object.entries(MIXES).map(([k, v]) => (
                      <option key={k} value={k}>
                        {v.label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <select value={pmix} onChange={(e) => setPmix(e.target.value)}>
                    {Object.entries(PLASTER).map(([k, v]) => (
                      <option key={k} value={k}>
                        {v.label}
                      </option>
                    ))}
                  </select>
                )}
              </label>
            </div>
          </div>

          <div className="calc-out">
            <div className="out-big">
              <span>Sand</span>
              <strong>
                {fmt(r.sand)} <small>CFT</small>
              </strong>
            </div>
            {mode === 'slab' && (
              <div className="out-big">
                <span>20 mm aggregate</span>
                <strong>
                  {fmt(r.agg)} <small>CFT</small>
                </strong>
              </div>
            )}
            <p className="out-loads">
              Sand alone is about <b>{fmt(loads10)}</b> load of a 10-wheel lorry or <b>{fmt(loads14)}</b> of a
              14-wheel lorry.
            </p>
            <a className="btn btn-brick" href={wa(msg)} target="_blank" rel="noreferrer">
              Send this to WhatsApp for a quote
            </a>
          </div>

          <div className="calc-viz" ref={vref}>
            {vSeen && (
              <Suspense fallback={<div className="mat-loading">Loading 3D…</div>}>
                <CalcPile cft={r.sand} active={vIn} />
              </Suspense>
            )}
            <div className="viz-cap">
              <small>Your sand, to scale</small>
              <strong>
                a heap about {fmt(dims.w)} ft wide and {fmt(dims.h)} ft high
              </strong>
              <span>Figure is 5.8 ft tall. Loose dry sand settles at roughly a 34° slope.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
