import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Categories from './components/Categories'
import Products from './components/Products'
import Why from './components/Why'
import Modal from './components/Modal'
import Footer from './components/Footer'

export default function App() {
  const [active, setActive] = useState('all')
  const [open, setOpen] = useState(null)
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Categories active={active} onPick={setActive} />
        <Products active={active} onPick={setActive} onOpen={setOpen} />
        <Why />
      </main>
      <Footer />
      {open && <Modal product={open} onClose={() => setOpen(null)} />}
    </>
  )
}
