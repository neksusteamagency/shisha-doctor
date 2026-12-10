import { useState } from 'react'
// Shows the product's first photo, or the category drawing when it has none.
export default function Pic({ p, src }) {
  const [bad, setBad] = useState(false)
  const url = !bad && (src || p.images?.[0])
  return <img src={url || `/products/${p.category}.svg`} alt={p.name} loading="lazy" onError={() => setBad(true)} />
}
