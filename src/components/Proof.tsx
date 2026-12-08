import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Words from './Words'
import { REVIEWS } from '../data'
import { reduceMotion } from '../lib/smooth'

gsap.registerPlugin(ScrollTrigger)

const STATS = [
  { v: 5000, s: '+', l: 'Projects supplied' },
  { v: 268, s: '', l: 'Areas covered' },
  { v: 15, s: '+', l: 'Years in business' },
  { v: 4.8, s: '★', l: 'Customer rating', d: 1 },
]

export default function Proof() {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reduceMotion()) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.stat-num').forEach((el) => {
        const end = Number(el.dataset.v)
        const d = Number(el.dataset.d ?? 0)
        const o = { v: 0 }
        ScrollTrigger.create({
          trigger: el,
          start: 'top 90%',
          once: true,
          onEnter: () =>
            gsap.to(o, {
              v: end,
              duration: 1.8,
              ease: 'power3.out',
              onUpdate: () => {
                el.textContent = d ? o.v.toFixed(d) : Math.round(o.v).toLocaleString('en-IN')
              },
            }),
        })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="reviews" className="sec light">
      <div className="wrap" ref={root}>
        <p className="kicker dark" data-reveal>
          <span className="dot" /> Customer reviews
        </p>
        <Words text="What Hyderabad builders say." />

        <ul className="stats">
          {STATS.map((s) => (
            <li key={s.l} data-reveal>
              <strong>
                <span className="stat-num" data-v={s.v} data-d={s.d ?? 0}>
                  {s.v}
                </span>
                {s.s}
              </strong>
              <span>{s.l}</span>
            </li>
          ))}
        </ul>

        <p className="note" data-reveal>
          Rated 4.8 out of 5 across 312 reviews from Google, Justdial and Facebook.
        </p>

        <div className="reviews" data-reveal>
          {REVIEWS.map((r) => (
            <figure key={r.n}>
              <blockquote>“{r.q}”</blockquote>
              <figcaption>
                <span className="avatar">{r.n.split(' ').map((p) => p[0]).join('')}</span>
                <div>
                  <b>{r.n}</b>
                  <small>{r.r}</small>
                </div>
                <em>{r.s}</em>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
