import { lazy, Suspense, useState } from 'react'
import { useCart } from './cart'
import { useProducts } from './useProducts'
import Header from './components/Header'
import Hero from './components/Hero'
import Categories from './components/Categories'
import Products from './components/Products'
import Why from './components/Why'
import Modal from './components/Modal'
import Cart from './components/Cart'
import Footer from './components/Footer'
import AgeGate from './components/AgeGate'

const Admin = lazy(() => import('./admin/Admin'))

function Shop() {
  const [active, setActive] = useState('all')
  const [open, setOpen] = useState(null)
  const [cartOpen, setCartOpen] = useState(false)
  const { products, loading, error } = useProducts()
  const cart = useCart(products)
  return (
    <>
     <AgeGate />
      <Header count={cart.count} onCart={() => setCartOpen(true)} />
      <main>
        <Hero />
        <Categories active={active} onPick={setActive} />
        <Products products={products} loading={loading} error={error} active={active} onPick={setActive} onOpen={setOpen} onAdd={cart.add} />
        <Why />
      </main>
      <Footer />
      {open && <Modal product={open} onClose={() => setOpen(null)} onAdd={cart.add} />}
      <Cart open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} />
    </>
  )
}

export default function App() {
  return window.location.pathname.startsWith('/admin')
    ? <Suspense fallback={null}><Admin /></Suspense>
    : <Shop />
}
