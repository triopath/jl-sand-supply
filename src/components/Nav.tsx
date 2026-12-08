import { useEffect, useState } from 'react'
import { scrollToId } from '../lib/smooth'
import { tel, wa, PHONE } from '../lib/contact'

const LINKS = [
  ['process', 'How we deliver'],
  ['materials', 'Materials'],
  ['calculator', 'Calculator'],
  ['rates', 'Rates'],
  ['areas', 'Areas'],
  ['reviews', 'Reviews'],
  ['faq', 'FAQ'],
]

export default function Nav() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  const go = (id: string) => {
    setOpen(false)
    scrollToId(id)
  }

  return (
    <header className={`nav ${solid ? 'solid' : ''} ${open ? 'open' : ''}`}>
      <div className="wrap nav-in">
        <a
          className="brand"
          href="#home"
          onClick={(e) => {
            e.preventDefault()
            go('home')
          }}
          aria-label="JL Sand Suppliers, home"
        >
          <span className="mark" aria-hidden="true" />
          <span>
            JL Sand Suppliers
            <small>Hyderabad · Since 2009</small>
          </span>
        </a>
        <nav className="links" aria-label="Main">
          {LINKS.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={(e) => {
                e.preventDefault()
                go(id)
              }}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-cta">
          <a className="btn btn-brick sm" href={tel}>
            {PHONE}
          </a>
        </div>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <i />
          <i />
        </button>
      </div>
      <div className="mobile-menu">
        {LINKS.map(([id, label]) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={(e) => {
              e.preventDefault()
              go(id)
            }}
          >
            {label}
          </a>
        ))}
        <a href={wa("Hi JL Sand Suppliers, I would like today's price and delivery availability.")} target="_blank" rel="noreferrer">
          WhatsApp us
        </a>
      </div>
    </header>
  )
}
