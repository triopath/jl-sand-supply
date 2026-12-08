import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import Words from './Words'
import { scrollToId } from '../lib/smooth'
import { tel, wa, PHONE } from '../lib/contact'

const SandField = lazy(() => import('./SandField'))

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const [active, setActive] = useState(true)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { threshold: 0 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section id="home" className="hero" ref={ref}>
      <div className="hero-canvas" aria-hidden="true">
        <Suspense fallback={null}>
          <SandField active={active} />
        </Suspense>
      </div>

      <div className="wrap hero-inner">
        <p className="kicker" data-reveal>
          <span className="dot" /> Hyderabad · Since 2009
        </p>
        <Words as="h1" className="hero-title" text="Sand suppliers in Hyderabad, loaded honest." />
        <p className="hero-sub" data-reveal data-delay="0.35">
          River sand, M sand, robo sand, aggregate, red bricks and kankara, delivered by lorry across
          Hyderabad. For home builders, contractors and large projects alike.
        </p>
        <div className="hero-cta" data-reveal data-delay="0.5">
          <a className="btn btn-brick" href={tel}>
            Call {PHONE}
          </a>
          <a
            className="btn btn-line"
            href={wa("Hi JL Sand Suppliers, I would like today's price and delivery availability for construction materials.")}
            target="_blank"
            rel="noreferrer"
          >
            Get quote on WhatsApp
          </a>
        </div>
        <ul className="hero-facts" data-reveal data-delay="0.65">
          <li>Best price</li>
          <li>Honest loading</li>
          <li>IS 383 materials</li>
          <li>24-hour delivery</li>
        </ul>
      </div>

      <div className="hero-foot wrap">
        <div className="rating">
          <strong>4.8</strong>
          <span>★ · 312 reviews</span>
        </div>
        <button className="scroll-cue" onClick={() => scrollToId('process')} aria-label="Scroll to how we deliver">
          <span>How it reaches you</span>
          <i />
        </button>
      </div>
    </section>
  )
}
