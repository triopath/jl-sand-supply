import type { FormEvent } from 'react'
import Words from './Words'
import { wa } from '../lib/contact'

export default function Quote() {
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const g = (k: string) => String(f.get(k) ?? '').trim()
    const lines = [
      'Hi JL Sand Suppliers, I would like a quote.',
      `Name: ${g('name')}`,
      `Phone: ${g('phone')}`,
      `Delivery area: ${g('area')}`,
      `Material: ${g('material')}`,
      g('grade') && `Grade / size: ${g('grade')}`,
      g('qty') && `Quantity: ${g('qty')}`,
      g('lorry') && `Lorry size: ${g('lorry')}`,
      g('date') && `Delivery date: ${g('date')}`,
      g('notes') && `Notes: ${g('notes')}`,
    ].filter(Boolean)
    window.open(wa(lines.join('\n')), '_blank', 'noopener')
  }

  return (
    <section id="quote" className="sec dark">
      <div className="wrap quote">
        <div>
          <p className="kicker" data-reveal>
            <span className="dot" /> Get a quote
          </p>
          <Words text="Order construction materials in Hyderabad today." />
          <p className="lead" data-reveal>
            Fill in the details and we send your quote on WhatsApp, usually confirmed within 30 minutes. Your details
            are formatted as a WhatsApp message. Nothing is stored on a server.
          </p>
        </div>

        <form onSubmit={submit} data-reveal>
          <label>
            Name *
            <input name="name" required autoComplete="name" />
          </label>
          <label>
            Phone *
            <input name="phone" required inputMode="tel" autoComplete="tel" />
          </label>
          <label>
            Delivery area *
            <input name="area" required />
          </label>
          <label>
            Material required *
            <select name="material" required defaultValue="">
              <option value="" disabled>
                Select material
              </option>
              <option>River Sand</option>
              <option>M Sand / Robo Sand</option>
              <option>Aggregate (10mm/20mm/40mm)</option>
              <option>Crusher Dust</option>
              <option>Red Bricks</option>
              <option>Kankara</option>
              <option>Mixed / Multiple</option>
            </select>
          </label>
          <label>
            Grade or size
            <input name="grade" />
          </label>
          <label>
            Estimated quantity
            <input name="qty" />
          </label>
          <label>
            Preferred lorry size
            <select name="lorry" defaultValue="">
              <option value="">Select lorry size</option>
              <option>10-Wheel (80–100 CFT)</option>
              <option>14-Wheel (120–150 CFT)</option>
              <option>20-Ton (Bulk)</option>
              <option>Not sure, please advise</option>
            </select>
          </label>
          <label>
            Preferred delivery date
            <input name="date" type="date" />
          </label>
          <label className="full">
            Additional notes
            <textarea name="notes" rows={3} />
          </label>
          <button className="btn btn-brick full" type="submit">
            Send quote request on WhatsApp
          </button>
        </form>
      </div>
    </section>
  )
}
