import { tel, wa } from '../lib/contact'

export default function Dock() {
  return (
    <div className="dock">
      <a className="dock-call" href={tel}>
        Call
      </a>
      <a
        className="dock-wa"
        href={wa("Hi JL Sand Suppliers, I would like today's price and delivery availability for construction materials.")}
        target="_blank"
        rel="noreferrer"
      >
        WhatsApp
      </a>
    </div>
  )
}
