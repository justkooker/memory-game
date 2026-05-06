// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app'
import { getAnalytics } from 'firebase/analytics'
import { getAuth } from 'firebase/auth'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: 'AIzaSyDZ6dXTCqAUjPJNRXGCuowsA6lp1nnxj0E',
  authDomain: 'memory-cards-94c4a.firebaseapp.com',
  projectId: 'memory-cards-94c4a',
  storageBucket: 'memory-cards-94c4a.firebasestorage.app',
  messagingSenderId: '624621252424',
  appId: '1:624621252424:web:3b410d7348c914cb758d7d',
  measurementId: 'G-4X0Z038K27',
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)
const analytics = getAnalytics(app)
const auth = getAuth(app)

export { app, analytics, auth }
