const items = [
  ['The full range in one place', 'Shisha, hoses, bowls, herbal tobacco, charcoal, vapes and foil, so one order covers the whole setup.'],
  ['Advice from people who smoke shisha', 'Not sure which hose or bowl fits? Ask, and we will point you to the right one.'],
  ['Delivery in Scarborough', 'Flat $15 delivery. Fill your cart, send the order on WhatsApp and we confirm with you.'],
]
export default function Why() {
  return (
    <section className="why" id="why">
      <h2>Why customers come back</h2>
      <div className="why-grid">
        {items.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}
      </div>
    </section>
  )
}
