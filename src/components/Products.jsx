import { useMemo, useState } from 'react'
import { categories } from '../data/products'
import { unit } from '../utils'
import Pic from './Pic'
import Price from './Price'
import AddBtn from './AddBtn'

const sorts = {
  featured: () => 0,
  low: (a, b) => unit(a) - unit(b),
  high: (a, b) => unit(b) - unit(a),
  name: (a, b) => a.name.localeCompare(b.name),
}

export default function Products({ products, loading, error, active, onPick, onOpen, onAdd }) {
  const [q, setQ] = useState('')
  const [sort, setSort] = useState('featured')
  const list = useMemo(() => products
    .filter(p => (active === 'all' || p.category === active) && p.name.toLowerCase().includes(q.trim().toLowerCase()))
    .sort(sorts[sort]), [products, active, q, sort])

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
      {loading ? <p className="empty">Loading products…</p>
        : error ? <p className="empty">Products could not be loaded. Please refresh the page.</p>
        : list.length === 0 ? <p className="empty">No products match. Try another word or category.</p> : (
        <div className="grid">
          {list.map(p => (
            <article className="card" key={p.id} tabIndex={0} onClick={() => onOpen(p)} onKeyDown={e => e.key === 'Enter' && onOpen(p)}>
              <div className="thumb">
                <Pic p={p} />
                {p.soldOut ? <em className="tag out">Sold out</em> : p.tag && <em className="tag">{p.tag}</em>}
              </div>
              <h3>{p.name}</h3>
              <Price p={p} />
              <AddBtn disabled={p.soldOut} onAdd={() => onAdd(p.id)} />
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
