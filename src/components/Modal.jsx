import { useEffect } from 'react'
import { categories } from '../data/products'
import { store } from '../config'

export default function Modal({ product, onClose }) {
  useEffect(() => {
    const key = e => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', key)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', key); document.body.style.overflow = '' }
  }, [onClose])
  if (!product) return null
  const cat = categories.find(c => c.id === product.category)?.name
  const msg = encodeURIComponent(`Hi ${store.name}, is "${product.name}" in stock?`)
  return (
    <div className="backdrop" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={product.name} onClick={e => e.stopPropagation()}>
        <button className="close" onClick={onClose} aria-label="Close">×</button>
        <div className="thumb big">
          {product.image ? <img src={product.image} alt={product.name} /> : <span>{cat}</span>}
        </div>
        <div className="info">
          <p className="crumb">{cat}</p>
          <h3>{product.name}</h3>
          <p className="price">${product.price}</p>
          <p>{product.desc}</p>
          <a className="btn" href={`https://wa.me/${store.whatsapp}?text=${msg}`} target="_blank" rel="noreferrer">Ask on WhatsApp</a>
        </div>
      </div>
    </div>
  )
}
