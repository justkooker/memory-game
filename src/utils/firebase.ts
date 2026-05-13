import { initializeApp } from 'firebase/app'
import { getAnalytics } from 'firebase/analytics'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyDZ6dXTCqAUjPJNRXGCuowsA6lp1nnxj0E',
  authDomain: 'memory-cards-94c4a.firebaseapp.com',
  projectId: 'memory-cards-94c4a',
  storageBucket: 'memory-cards-94c4a.firebasestorage.app',
  messagingSenderId: '624621252424',
  appId: '1:624621252424:web:3b410d7348c914cb758d7d',
  measurementId: 'G-4X0Z038K27',
}

const app = initializeApp(firebaseConfig)
const analytics = getAnalytics(app)
const auth = getAuth(app)
const db = getFirestore(app)

export { app, analytics, auth, db }
