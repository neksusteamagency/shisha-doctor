import { useState } from 'react'
export default function AddBtn({ onAdd, solid, disabled }) {
  const [done, setDone] = useState(false)
  const click = e => {
    e.stopPropagation(); onAdd(); setDone(true); setTimeout(() => setDone(false), 1200)
  }
  return (
    <button className={'add' + (solid ? ' solid' : '')} disabled={disabled} onClick={click}>
      {disabled ? 'Sold out' : done ? 'Added ✓' : 'Add to cart'}
    </button>
  )
}
