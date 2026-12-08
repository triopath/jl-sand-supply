import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import LorryShape from './LorryShape'
import { STAGES } from '../data'
import { reduceMotion } from '../lib/smooth'

gsap.registerPlugin(ScrollTrigger)

const X = [130, 370, 610, 850, 1070]
const LABELS = ['Quarry', 'Wash & grade', 'Measure', 'Receipt', 'Your site']

export default function Story() {
  const root = useRef<HTMLElement>(null)
  const lorry = useRef<SVGGElement>(null)
  const fill = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const [stage, setStage] = useState(0)

  useEffect(() => {
    if (reduceMotion()) return
    const ctx = gsap.context(() => {
      gsap.set(lorry.current, { x: -20 })
      // Cache everything once: no selector lookups or layout reads while scrolling.
      const hubs = gsap.utils.toArray<SVGGElement>('.story .wheel-hub')
      gsap.set(hubs, { transformOrigin: '50% 50%' })
      const setLorry = gsap.quickSetter(lorry.current, 'x', 'px')
      const setPan = gsap.quickSetter(svgRef.current, 'x', 'px')
      const setFill = gsap.quickSetter(fill.current, 'scaleX')
      const setHubs = hubs.map((h) => gsap.quickSetter(h, 'rotation', 'deg'))
      let over = 0
      let last = -1
      const measure = () => {
        const svg = svgRef.current
        const box = svg?.parentElement
        over = svg && box ? Math.max(0, svg.getBoundingClientRect().width - box.clientWidth) : 0
      }
      measure()
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top top',
        end: '+=3400',
        pin: true,
        scrub: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onRefresh: () => {
          gsap.set(svgRef.current, { x: 0 })
          measure()
        },
        onUpdate: (self) => {
          const p = self.progress
          setLorry(-20 + p * 1030)
          setPan(-over * p)
          setFill(p)
          const rot = p * 3600
          for (const s of setHubs) s(rot)
          const st = Math.min(4, Math.floor(p * 5))
          if (st !== last) {
            last = st
            setStage(st)
          }
        },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="process" className="story" ref={root}>
      <div className="wrap story-top">
        <p className="kicker dark">
          <span className="dot" /> How it reaches you
        </p>
        <div className="story-count" aria-hidden="true">
          <span>{STAGES[stage].n}</span>
          <small>/ 05</small>
        </div>
        <div className="story-panels">
          {STAGES.map((s, i) => (
            <article key={s.n} className={`panel ${i === stage ? 'on' : ''}`} aria-hidden={i !== stage}>
              <h2>{s.title}</h2>
              <p>{s.body}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="story-scene">
        <svg ref={svgRef} viewBox="0 0 1200 360" preserveAspectRatio="xMidYMax meet" role="img" aria-label="A lorry travelling from the quarry through washing, measuring and receipting to your site">
          <path d="M0 250 Q150 180 300 235 T620 215 T920 230 T1200 200 V290 H0Z" fill="#E2D3AF" />
          <path d="M0 270 Q200 225 420 262 T860 250 T1200 258 V290 H0Z" fill="#D6C497" />
          <rect x="0" y="290" width="1200" height="70" fill="#24211B" />
          <path d="M0 322 H1200" stroke="#F7F1E3" strokeOpacity=".5" strokeWidth="3" strokeDasharray="26 22" />

          {/* 1 quarry */}
          <g className={`st ${stage === 0 ? 'on' : ''}`} transform={`translate(${X[0]} 290)`}>
            <polygon points="-78,0 -78,-34 -48,-34 -48,-72 -12,-72 -12,-108 38,-108 38,-66 70,-66 70,0" fill="#C9A56A" stroke="#1D1A15" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M-48 -34 H-12 M-12 -72 H38 M38 -66 V0" stroke="#1D1A15" strokeOpacity=".3" strokeWidth="2" />
            <polygon points="48,0 78,-26 108,0" fill="#D29A36" stroke="#1D1A15" strokeWidth="2.5" strokeLinejoin="round" />
          </g>

          {/* 2 wash */}
          <g className={`st ${stage === 1 ? 'on' : ''}`} transform={`translate(${X[1]} 290)`}>
            <path d="M-62 -8 L40 -78" stroke="#1D1A15" strokeWidth="14" strokeLinecap="round" />
            <path d="M-62 -8 L40 -78" stroke="#D29A36" strokeWidth="7" strokeLinecap="round" />
            <path d="M-58 0 V-14 M34 0 V-62" stroke="#1D1A15" strokeWidth="4" />
            {[0, 1, 2, 3].map((i) => (
              <circle key={i} className="drip" cx={-20 + i * 14} cy={-60 + i * 4} r="3.2" fill="#6E8793" style={{ animationDelay: `${i * 0.28}s` }} />
            ))}
            <polygon points="44,0 70,-22 96,0" fill="#E3D0A2" stroke="#1D1A15" strokeWidth="2.5" strokeLinejoin="round" />
          </g>

          {/* 3 measure */}
          <g className={`st ${stage === 2 ? 'on' : ''}`} transform={`translate(${X[2]} 290)`}>
            <rect x="-84" y="-12" width="168" height="12" fill="#1D1A15" />
            <circle cx="0" cy="-86" r="46" fill="#F7F1E3" stroke="#1D1A15" strokeWidth="2.5" />
            {Array.from({ length: 9 }, (_, i) => {
              const a = (-120 + i * 30) * (Math.PI / 180)
              return <line key={i} x1={Math.cos(a) * 34} y1={-86 + Math.sin(a) * 34} x2={Math.cos(a) * 41} y2={-86 + Math.sin(a) * 41} stroke="#1D1A15" strokeWidth="2" />
            })}
            <g transform="translate(0 -86)">
              <line className="needle" x1="0" y1="0" x2="0" y2="-32" stroke="#B34A27" strokeWidth="3.5" strokeLinecap="round" />
            </g>
            <circle cx="0" cy="-86" r="4.5" fill="#1D1A15" />
            <path d="M0 -40 V-12" stroke="#1D1A15" strokeWidth="4" />
          </g>

          {/* 4 receipt */}
          <g className={`st ${stage === 3 ? 'on' : ''}`} transform={`translate(${X[3]} 290)`}>
            <path d="M-36 0 V-128 H36 V0 L28 -8 L18 0 L8 -8 L-2 0 L-12 -8 L-22 0 L-29 -8Z" fill="#F7F1E3" stroke="#1D1A15" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M-22 -108 H22 M-22 -94 H12 M-22 -80 H22 M-22 -66 H6" stroke="#1D1A15" strokeOpacity=".45" strokeWidth="3" strokeLinecap="round" />
            <circle cx="12" cy="-34" r="17" fill="none" stroke="#B34A27" strokeWidth="3" />
            <path d="M4 -34 L10 -28 L21 -41" fill="none" stroke="#B34A27" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>

          {/* 5 site */}
          <g className={`st ${stage === 4 ? 'on' : ''}`} transform={`translate(${X[4]} 290)`}>
            <rect x="-70" y="-84" width="120" height="84" fill="#B34A27" stroke="#1D1A15" strokeWidth="2.5" />
            <path d="M-70 -56 H50 M-70 -28 H50 M-30 -84 V-56 M10 -56 V-28 M-30 -28 V0 M10 -28 V0" stroke="#1D1A15" strokeOpacity=".35" strokeWidth="2" />
            <rect x="-78" y="-96" width="136" height="12" fill="#1D1A15" />
            <path d="M-70 -96 V-132 M50 -96 V-132 M-70 -132 H50" stroke="#1D1A15" strokeWidth="3" />
          </g>

          {LABELS.map((l, i) => (
            <text key={l} x={X[i]} y="344" textAnchor="middle" className={`st-label ${stage === i ? 'on' : ''}`}>
              {l}
            </text>
          ))}

          <g transform="translate(0 290)">
            <g ref={lorry}>
              <LorryShape axles={3} load={0.9} />
            </g>
          </g>
        </svg>
        <div className="story-progress" aria-hidden="true">
          <div ref={fill} />
        </div>
      </div>
    </section>
  )
}
