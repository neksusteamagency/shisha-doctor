import { store } from '../config'
export default function Footer() {
  return (
    <footer className="footer" id="visit">
      <div className="f-grid">
        <div><h2>{store.name}</h2><p>Everything for your shisha, under one roof.</p></div>
        <div><h3>Visit</h3><p style={{ whiteSpace: 'pre-line' }}>{store.address}</p><p>{store.hours}</p></div>
        <div><h3>Contact</h3>
          <p><a href={`tel:${store.phone.replace(/\s/g, '')}`}>{store.phone}</a></p>
          <p><a href={`https://wa.me/${store.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp</a></p>
          <p><a href={store.instagram} target="_blank" rel="noreferrer">Instagram</a></p>
        </div>
      </div>
      <p className="fine">Herbal tobacco and related products are for adults of legal age only. Delivery is available in Scarborough only.</p>
    </footer>
  )
}
