import { useState } from 'react'
export default function Header({ count, onCart }) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <header className="header">
      <a className="logo" href="#top">Shisha Doctor</a>
      <nav aria-label="Main" className={open ? 'open' : ''}>
        <a href="#categories" onClick={close}>Categories</a>
        <a href="#products" onClick={close}>Products</a>
        <a href="#why" onClick={close}>About</a>
        <a href="#visit" onClick={close}>Visit us</a>
      </nav>
      <div className="actions">
        <button className="cartbtn" onClick={onCart} aria-label={`Cart, ${count} items`}>Cart <b>{count}</b></button>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(o => !o)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  )
}
