import { useEffect, useState } from 'react'
import { unit } from './utils'

export function useCart(products) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('sd-cart')) || [] } catch { return [] }
  })
  useEffect(() => { try { localStorage.setItem('sd-cart', JSON.stringify(items)) } catch {} }, [items])
  const add = id => setItems(c => c.some(i => i.id === id) ? c.map(i => i.id === id ? { ...i, qty: i.qty + 1 } : i) : [...c, { id, qty: 1 }])
  const setQty = (id, q) => setItems(c => q < 1 ? c.filter(i => i.id !== id) : c.map(i => i.id === id ? { ...i, qty: q } : i))
  const clear = () => setItems([])
  const lines = items.map(i => ({ p: products.find(p => p.id === i.id), qty: i.qty })).filter(l => l.p && !l.p.soldOut)
  const count = lines.reduce((n, l) => n + l.qty, 0)
  const subtotal = lines.reduce((n, l) => n + unit(l.p) * l.qty, 0)
  return { lines, count, subtotal, add, setQty, clear }
}
