import { useMemo, useState } from 'react'
import { categories, products } from '../data/products'

const sorts = {
  featured: () => 0,
  low: (a, b) => a.price - b.price,
  high: (a, b) => b.price - a.price,
  name: (a, b) => a.name.localeCompare(b.name),
}

export default function Products({ active, onPick, onOpen }) {
  const [q, setQ] = useState('')
  const [sort, setSort] = useState('featured')
  const list = useMemo(() => products
    .filter(p => (active === 'all' || p.category === active) && p.name.toLowerCase().includes(q.trim().toLowerCase()))
    .sort(sorts[sort]), [active, q, sort])
  const label = id => categories.find(c => c.id === id)?.name

  return (
    <section className="section" id="products">
      <div className="bar">
        <h2>All products</h2>
        <div className="tools">
          <input type="search" placeholder="Search products" value={q} onChange={e => setQ(e.target.value)} aria-label="Search products" />
          <select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort products">
            <option value="featured">Featured</option>
            <option value="low">Price, low to high</option>
            <option value="high">Price, high to low</option>
            <option value="name">Name, A to Z</option>
          </select>
        </div>
      </div>
      <div className="chips">
        {[{ id: 'all', name: 'All' }, ...categories].map(c => (
          <button key={c.id} className={active === c.id ? 'on' : ''} onClick={() => onPick(c.id)}>{c.name}</button>
        ))}
      </div>
      {list.length === 0 ? <p className="empty">No products match. Try another word or category.</p> : (
        <div className="grid">
          {list.map(p => (
            <article className="card" key={p.id} tabIndex={0} onClick={() => onOpen(p)} onKeyDown={e => e.key === 'Enter' && onOpen(p)}>
              <div className="thumb">
                {p.image ? <img src={p.image} alt={p.name} /> : <span>{label(p.category)}</span>}
                {p.tag && <em className="tag">{p.tag}</em>}
              </div>
              <h3>{p.name}</h3>
              <p className="price">${p.price}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
