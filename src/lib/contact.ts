export const PHONE_INTL = '917674934373'
export const PHONE = '7674934373'
export const EMAIL = 'njlsandsupplyers@gmail.com'

export const wa = (msg: string) =>
  `https://wa.me/${PHONE_INTL}?text=${encodeURIComponent(msg)}`

export const waRate = (item: string) =>
  wa(`Hi JL Sand Suppliers, I would like today's rate and delivery availability for ${item}.`)

export const tel = `tel:${PHONE}`
