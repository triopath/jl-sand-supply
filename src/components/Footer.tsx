import { EMAIL, PHONE, tel, wa } from '../lib/contact'

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="wrap">
        <div className="foot-cta">
          <h2>Call or WhatsApp for today’s price, delivery and bulk quote.</h2>
          <div className="btn-row">
            <a className="btn btn-brick" href={tel}>
              Call {PHONE}
            </a>
            <a className="btn btn-line" href={wa("Hi JL Sand Suppliers, I would like today's price and delivery availability.")} target="_blank" rel="noreferrer">
              WhatsApp now
            </a>
          </div>
        </div>
        <div className="foot-grid">
          <div>
            <h4>JL Sand Suppliers</h4>
            <p>River sand, M sand, aggregate, bricks and kankara. Hyderabad since 2009.</p>
          </div>
          <div>
            <h4>Call us</h4>
            <a href={tel}>{PHONE}</a>
          </div>
          <div>
            <h4>Email</h4>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
          <div>
            <h4>Location and hours</h4>
            <p>Hyderabad, Telangana</p>
            <p>Open 7 days · 7:00 AM – 9:00 PM</p>
          </div>
        </div>
        <p className="copy">© {new Date().getFullYear()} JL Sand Suppliers. All rights reserved.</p>
      </div>
    </footer>
  )
}
