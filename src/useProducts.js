import { useEffect, useState } from 'react'
import { collection, onSnapshot, orderBy, query } from 'firebase/firestore'
import { db } from './firebase'

export function useProducts() {
  const [state, set] = useState({ products: [], loading: true, error: false })
  useEffect(() => onSnapshot(
    query(collection(db, 'products'), orderBy('createdAt')),
    s => set({ products: s.docs.map(d => ({ id: d.id, ...d.data() })), loading: false, error: false }),
    () => set({ products: [], loading: false, error: true }),
  ), [])
  return state
}
