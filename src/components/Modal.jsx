import { useEffect, useState } from 'react'
import { categories } from '../data/products'
import { store } from '../config'
import Pic from './Pic'
import Price from './Price'
import AddBtn from './AddBtn'

export default function Modal({ product, onClose, onAdd }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const key = e => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', key)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', key); document.body.style.overflow = '' }
  }, [onClose])
  if (!product) return null
  const imgs = product.images || []
  const cat = categories.find(c => c.id === product.category)?.name
  const msg = encodeURIComponent(`Hi ${store.name}, is "${product.name}" in stock?`)
  return (
    <div className="backdrop" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={product.name} onClick={e => e.stopPropagation()}>
        <button className="close" onClick={onClose} aria-label="Close">×</button>
        <div>
          <div className="thumb big"><Pic p={product} src={imgs[i]} /></div>
          {imgs.length > 1 && (
            <div className="thumbs">
              {imgs.map((u, k) => (
                <button key={u} className={k === i ? 'on' : ''} onClick={() => setI(k)} aria-label={`Photo ${k + 1}`}><img src={u} alt="" /></button>
              ))}
            </div>
          )}
        </div>
        <div className="info">
          <p className="crumb">{cat}</p>
          <h3>{product.name}</h3>
          <Price p={product} />
          {product.desc && <p>{product.desc}</p>}
          <div className="btns">
            <AddBtn solid disabled={product.soldOut} onAdd={() => onAdd(product.id)} />
            <a className="btn ghost" href={`https://wa.me/${store.whatsapp}?text=${msg}`} target="_blank" rel="noreferrer">Ask on WhatsApp</a>
          </div>
        </div>
      </div>
    </div>
  )
}
