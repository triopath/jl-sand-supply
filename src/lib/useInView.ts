import { useEffect, useRef, useState } from 'react'

/** [ref, inView, everSeen] — lets heavy 3D scenes mount late and pause off-screen. */
export function useInView<T extends Element>(rootMargin = '250px') {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        setInView(e.isIntersecting)
        if (e.isIntersecting) setSeen(true)
      },
      { rootMargin },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [rootMargin])

  return [ref, inView, seen] as const
}
