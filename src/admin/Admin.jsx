import { useEffect, useMemo, useState } from 'react'
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { addDoc, collection, deleteDoc, doc, updateDoc, writeBatch } from 'firebase/firestore'
import { deleteObject, getDownloadURL, ref, uploadBytes } from 'firebase/storage'
import { auth, db, storage } from '../firebase'
import { categories } from '../data/products'
import { samples } from '../data/sample'
import { useProducts } from '../useProducts'
import { money } from '../utils'
import Pic from '../components/Pic'
import './admin.css'

async function shrink(file) {
  const bmp = await createImageBitmap(file)
  const s = Math.min(1, 1200 / Math.max(bmp.width, bmp.height))
  const c = document.createElement('canvas')
  c.width = Math.round(bmp.width * s); c.height = Math.round(bmp.height * s)
  const x = c.getContext('2d')
  x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height)
  x.drawImage(bmp, 0, 0, c.width, c.height)
  return new Promise(r => c.toBlob(r, 'image/jpeg', 0.85))
}
async function upload(file) {
  const r = ref(storage, `products/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`)
  await uploadBytes(r, await shrink(file), { contentType: 'image/jpeg' })
  return getDownloadURL(r)
}
const drop = url => deleteObject(ref(storage, url)).catch(() => {})

export default function Admin() {
  const [user, setUser] = useState(undefined)
  useEffect(() => onAuthStateChanged(auth, setUser), [])
  if (user === undefined) return <p className="a-center">Loading…</p>
  return user ? <Dashboard user={user} /> : <Login />
}

function Login() {
  const [email, setEmail] = useState('')
  const [pw, setPw] = useState('')
  const [err, setErr] = useState('')
  const go = async e => {
    e.preventDefault(); setErr('')
    try { await signInWithEmailAndPassword(auth, email.trim(), pw) } catch { setErr('Wrong email or password.') }
  }
  return (
    <div className="a-center">
      <form className="a-login" onSubmit={go}>
        <h1>Shisha Doctor</h1>
        <p>Dashboard login</p>
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="username" required />
        <input type="password" placeholder="Password" value={pw} onChange={e => setPw(e.target.value)} autoComplete="current-password" required />
        {err && <p className="a-err">{err}</p>}
        <button className="a-btn">Log in</button>
      </form>
    </div>
  )
}

function Dashboard({ user }) {
  const { products, loading, error } = useProducts()
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('all')
  const [editing, setEditing] = useState(null)
  const [busy, setBusy] = useState(false)
  const catName = id => categories.find(c => c.id === id)?.name || id
  const list = useMemo(() => products.filter(p =>
    (cat === 'all' || p.category === cat) && p.name.toLowerCase().includes(q.trim().toLowerCase())), [products, cat, q])

  const remove = async p => {
    if (!confirm(`Delete "${p.name}"? This cannot be undone.`)) return
    try { await deleteDoc(doc(db, 'products', p.id)); (p.images || []).forEach(drop) } catch { alert('Could not delete. Are you logged in as the admin?') }
  }
  const toggleSold = p => updateDoc(doc(db, 'products', p.id), { soldOut: !p.soldOut }).catch(() => alert('Could not update.'))
  const importSamples = async () => {
    if (!confirm(`Import ${samples.length} sample products?`)) return
    setBusy(true)
    try {
      const b = writeBatch(db), now = Date.now()
      samples.forEach((s, i) => b.set(doc(collection(db, 'products')), { ...s, createdAt: now + i }))
      await b.commit()
    } catch { alert('Import failed. Check your Firestore rules and admin email.') }
    setBusy(false)
  }

  return (
    <div className="a-wrap">
      <header className="a-top">
        <h1>Products <span>{products.length}</span></h1>
        <div>
          <a href="/" className="a-link">View site</a>
          <button className="a-link" onClick={() => signOut(auth)}>Log out ({user.email})</button>
        </div>
      </header>
      <div className="a-tools">
        <input type="search" placeholder="Search" value={q} onChange={e => setQ(e.target.value)} />
        <select value={cat} onChange={e => setCat(e.target.value)}>
          <option value="all">All categories</option>
          {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <button className="a-btn" onClick={() => setEditing('new')}>+ Add product</button>
      </div>
      {loading ? <p className="a-note">Loading…</p> : error ? <p className="a-err">Could not load products. Check your Firebase config in src/firebase.js.</p> : products.length === 0 ? (
        <div className="a-note">
          <p>No products yet.</p>
          <button className="a-btn ghost" disabled={busy} onClick={importSamples}>Import {samples.length} sample products</button>
        </div>
      ) : (
        <table className="a-table">
          <thead><tr><th></th><th>Name</th><th>Category</th><th>Price</th><th></th></tr></thead>
          <tbody>
            {list.map(p => (
              <tr key={p.id} className={p.soldOut ? 'sold' : ''}>
                <td><div className="a-img"><Pic p={p} /></div></td>
                <td>{p.name}{p.soldOut && <em> (sold out)</em>}</td>
                <td>{catName(p.category)}</td>
                <td>{p.sale != null ? <><b>{money(p.sale)}</b> <s>{money(p.price)}</s></> : money(p.price)}</td>
                <td className="a-act">
                  <button onClick={() => setEditing(p)}>Edit</button>
                  <button onClick={() => toggleSold(p)}>{p.soldOut ? 'In stock' : 'Sold out'}</button>
                  <button className="del" onClick={() => remove(p)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {editing && <Form key={editing.id || 'new'} product={editing === 'new' ? {} : editing} onClose={() => setEditing(null)} />}
    </div>
  )
}

function Form({ product, onClose }) {
  const isNew = !product.id
  const [f, setF] = useState({
    name: product.name || '', category: product.category || categories[0].id, price: product.price ?? '',
    sale: product.sale ?? '', tag: product.tag || '', desc: product.desc || '', soldOut: !!product.soldOut,
  })
  const [imgs, setImgs] = useState(product.images || [])
  const [fresh, setFresh] = useState([])
  const [removed, setRemoved] = useState([])
  const [up, setUp] = useState(0)
  const [err, setErr] = useState('')
  const [saving, setSaving] = useState(false)
  const set = k => e => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  const add = async e => {
    const files = [...e.target.files]; e.target.value = ''
    setErr(''); setUp(n => n + files.length)
    for (const file of files) {
      try { const url = await upload(file); setImgs(a => [...a, url]); setFresh(a => [...a, url]) }
      catch { setErr('A photo could not be uploaded. Check that Storage is enabled and the file is an image (JPG or PNG).') }
      setUp(n => n - 1)
    }
  }
  const del = url => {
    setImgs(a => a.filter(x => x !== url))
    if (fresh.includes(url)) { drop(url); setFresh(a => a.filter(x => x !== url)) } else setRemoved(a => [...a, url])
  }
  const save = async e => {
    e.preventDefault()
    const price = Number(f.price), sale = f.sale === '' ? null : Number(f.sale)
    if (!f.name.trim() || !(price > 0)) return setErr('Name and a price are required.')
    if (sale != null && !(sale > 0 && sale < price)) return setErr('The discounted price must be lower than the original price.')
    setSaving(true); setErr('')
    const data = { name: f.name.trim(), category: f.category, price, sale, tag: f.tag.trim(), desc: f.desc.trim(), soldOut: f.soldOut, images: imgs }
    try {
      if (isNew) await addDoc(collection(db, 'products'), { ...data, createdAt: Date.now() })
      else await updateDoc(doc(db, 'products', product.id), data)
      removed.forEach(drop); onClose()
    } catch { setErr('Could not save. Check that you are logged in as the admin and the Firestore rules allow it.'); setSaving(false) }
  }
  const cancel = () => { fresh.forEach(drop); onClose() }

  return (
    <div className="backdrop" onClick={cancel}>
      <form className="a-panel" onClick={e => e.stopPropagation()} onSubmit={save}>
        <h2>{isNew ? 'Add product' : 'Edit product'}</h2>
        <label>Name<input value={f.name} onChange={set('name')} required /></label>
        <label>Category
          <select value={f.category} onChange={set('category')}>
            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </label>
        <div className="a-row">
          <label>Original price (CAD)<input type="number" min="0" step="0.01" value={f.price} onChange={set('price')} required /></label>
          <label>Discounted price (optional)<input type="number" min="0" step="0.01" value={f.sale} onChange={set('sale')} /></label>
        </div>
        <label>Label (optional, e.g. New, Best seller)<input value={f.tag} onChange={set('tag')} maxLength={20} /></label>
        <label>Description<textarea rows="4" value={f.desc} onChange={set('desc')} /></label>
        <div className="a-photos">
          <span>Photos (the first one is the main photo)</span>
          <div className="a-thumbs">
            {imgs.map((u, k) => (
              <div key={u} className={'a-th' + (k === 0 ? ' main' : '')}>
                <img src={u} alt="" />
                <div>
                  {k > 0 && <button type="button" onClick={() => setImgs([u, ...imgs.filter(x => x !== u)])}>Main</button>}
                  <button type="button" onClick={() => del(u)}>Remove</button>
                </div>
              </div>
            ))}
            {up > 0 && <div className="a-th wait">Uploading…</div>}
            <label className="a-add">+ Add photos<input type="file" accept="image/*" multiple hidden onChange={add} /></label>
          </div>
        </div>
        <label className="a-check"><input type="checkbox" checked={f.soldOut} onChange={set('soldOut')} />Sold out (cannot be added to cart)</label>
        {err && <p className="a-err">{err}</p>}
        <div className="a-row end">
          <button type="button" className="a-btn ghost" onClick={cancel}>Cancel</button>
          <button className="a-btn" disabled={saving || up > 0}>{saving ? 'Saving…' : 'Save'}</button>
        </div>
      </form>
    </div>
  )
}
