const items = [
  ['The full range in one place', 'Shisha, hoses, bowls, tobacco, charcoal and foil, so one visit covers the whole setup.'],
  ['Advice from people who smoke shisha', 'Not sure which hose or bowl fits? Ask, and we will point you to the right one.'],
  ['Ask before you come', 'Message us on WhatsApp to check stock on any product.'],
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
