import { useEffect, useState } from 'react'
import { store } from '../config'



export default function AgeGate() {
  const [ok, setOk] = useState(false)
  const [checked, setChecked] = useState(false)
  useEffect(() => {
    document.body.style.overflow = ok ? '' : 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [ok])
  if (ok) return null
  const enter = () =>  setOk(true) 
  return (
    <div className="age">
      <div className="age-box" role="dialog" aria-modal="true" aria-labelledby="age-t">
        <h2 id="age-t">{store.name}</h2>
        <p>This website sells herbal tobacco and related products. You must be 19 or older to enter.</p>
        <label className="age-check">
          <input type="checkbox" checked={checked} onChange={e => setChecked(e.target.checked)} />
          I confirm that I am 19 years of age or older
        </label>
        <button className="btn" disabled={!checked} onClick={enter}>Enter site</button>
        <a className="age-exit" href="https://www.google.com">I am under 19, exit</a>
      </div>
    </div>
  )
}