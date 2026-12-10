import { money } from '../utils'
export default function Price({ p }) {
  if (p.sale == null) return <p className="price">{money(p.price)}</p>
  return (
    <p className="price">
      <strong>{money(p.sale)}</strong><s>{money(p.price)}</s>
      <em className="off">-{Math.round(100 - (p.sale / p.price) * 100)}%</em>
    </p>
  )
}
