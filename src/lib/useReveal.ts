import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { reduceMotion } from './smooth'

gsap.registerPlugin(ScrollTrigger)

/** Scroll-triggered reveals for [data-words] headlines and [data-reveal] blocks. */
export function useReveal() {
  useEffect(() => {
    if (reduceMotion()) {
      document.documentElement.classList.add('no-motion')
      return
    }
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-words]').forEach((el) => {
        const inner = el.querySelectorAll('.wi')
        gsap.set(inner, { yPercent: 115, visibility: 'visible' })
        ScrollTrigger.create({
          trigger: el,
          start: 'top 88%',
          once: true,
          onEnter: () =>
            gsap.to(inner, { yPercent: 0, duration: 1.05, ease: 'power4.out', stagger: 0.055 }),
        })
      })
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        const delay = Number(el.dataset.delay ?? 0)
        gsap.set(el, { opacity: 0, y: 28 })
        ScrollTrigger.create({
          trigger: el,
          start: 'top 90%',
          once: true,
          onEnter: () =>
            gsap.to(el, { opacity: 1, y: 0, duration: 0.9, delay, ease: 'power3.out' }),
        })
      })
    })
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 600)
    return () => {
      window.clearTimeout(t)
      ctx.revert()
    }
  }, [])
}
