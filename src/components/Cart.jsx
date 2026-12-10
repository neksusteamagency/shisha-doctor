import { useEffect, useState } from 'react'
import { store } from '../config'
import { money, unit } from '../utils'
import Pic from './Pic'

export default function Cart({ open, onClose, cart }) {
  const { lines, subtotal, setQty, clear } = cart
  const [f, setF] = useState({ name: '', phone: '', address: '', area: false, age: false })
  const set = k => e => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })
  const total = subtotal + store.delivery
  const ok = lines.length > 0 && f.name.trim() && f.phone.trim() && f.address.trim() && f.area && f.age

  useEffect(() => {
    if (!open) return
    const key = e => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', key)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', key); document.body.style.overflow = '' }
  }, [open, onClose])
  if (!open) return null

  const send = () => {
    const list = lines.map((l, i) => `${i + 1}. ${l.p.name} x${l.qty} - ${money(unit(l.p) * l.qty)}`).join('\n')
    const text = `Hello ${store.name}, I'd like to place a delivery order:\n\n${list}\n\nSubtotal: ${money(subtotal)}\nDelivery: ${money(store.delivery)}\nTotal: ${money(total)}\n\nFull name: ${f.name.trim()}\nPhone: ${f.phone.trim()}\nFull address: ${f.address.trim()}\n\nNote: delivery is ${money(store.delivery)} CAD and only available in ${store.area}.`
    window.open(`https://wa.me/${store.whatsapp}?text=${encodeURIComponent(text)}`, '_blank')
  }

  return (
    <div className="backdrop side" onClick={onClose}>
      <aside className="drawer" role="dialog" aria-modal="true" aria-label="Cart" onClick={e => e.stopPropagation()}>
        <div className="d-head"><h3>Your cart</h3><button className="close" onClick={onClose} aria-label="Close">×</button></div>
        {lines.length === 0 ? <p className="empty">Your cart is empty. Add something from the shop.</p> : (
          <>
            <ul className="lines">
              {lines.map(({ p, qty }) => (
                <li key={p.id}>
                  <div className="mini"><Pic p={p} /></div>
                  <div className="l-info">
                    <strong>{p.name}</strong>
                    <span>{money(unit(p))} each</span>
                    <div className="qty">
                      <button onClick={() => setQty(p.id, qty - 1)} aria-label="Remove one">−</button>
                      <b>{qty}</b>
                      <button onClick={() => setQty(p.id, qty + 1)} aria-label="Add one">+</button>
                    </div>
                  </div>
                  <b>{money(unit(p) * qty)}</b>
                </li>
              ))}
            </ul>
            <button className="link" onClick={clear}>Clear cart</button>
            <div className="totals">
              <div><span>Subtotal</span><span>{money(subtotal)}</span></div>
              <div><span>Delivery</span><span>{money(store.delivery)}</span></div>
              <div className="grand"><span>Total</span><span>{money(total)}</span></div>
            </div>
            <p className="note">Delivery is {money(store.delivery)} CAD and only available in {store.area}. You will confirm the order with us on WhatsApp.</p>
            <div className="form">
              <label>Full name<input value={f.name} onChange={set('name')} autoComplete="name" /></label>
              <label>Phone number<input type="tel" value={f.phone} onChange={set('phone')} autoComplete="tel" /></label>
              <label>Full address<textarea rows="3" value={f.address} onChange={set('address')} autoComplete="street-address" /></label>
              <label className="check"><input type="checkbox" checked={f.area} onChange={set('area')} />My address is in {store.area}</label>
              <label className="check"><input type="checkbox" checked={f.age} onChange={set('age')} />I am 19 or older</label>
              <button className="btn" disabled={!ok} onClick={send}>Checkout on WhatsApp</button>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
