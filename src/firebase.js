import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'
import { getStorage } from 'firebase/storage'

// Paste your Firebase web app config here (Firebase console > Project settings > Your apps > Web app).
const firebaseConfig = {
  apiKey: "AIzaSyDJKQcdtcY3wCHHQyrQ5RRXlpF5k7hAmfU",
  authDomain: "shisha-doctor.firebaseapp.com",
  projectId: "shisha-doctor",
  storageBucket: "shisha-doctor.firebasestorage.app",
  messagingSenderId: "583222655320",
  appId: "1:583222655320:web:a28538f19b772673f58d2d"
};

const app = initializeApp(firebaseConfig)
export const db = getFirestore(app)
export const auth = getAuth(app)
export const storage = getStorage(app)
