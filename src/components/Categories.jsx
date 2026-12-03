import { categories } from '../data/products'
export default function Categories({ active, onPick }) {
  return (
    <section className="section light" id="categories">
      <h2>Shop by category</h2>
      <div className="cat-grid">
        {categories.map(c => (
          <a key={c.id} href="#products" className={'cat' + (active === c.id ? ' on' : '')} onClick={() => onPick(c.id)}>
            <strong>{c.name}</strong>
            <span>{c.note}</span>
          </a>
        ))}
      </div>
    </section>
  )
}
