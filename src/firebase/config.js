import { getApp, getApps, initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

// Firebase web config is read from environment variables (see .env.example).
// Never hardcode real values here — set them in .env.local / Vercel.
// Values pasted into Vercel sometimes keep quotes or a trailing comma
// from the Firebase snippet (e.g. "abc",) — clean those up.
const clean = (value) =>
  String(value ?? '')
    .trim()
    .replace(/,$/, '')
    .replace(/^["']|["']$/g, '')
    .trim()

// Each variable must be referenced literally so Vite can inline it at build time.
const ENV = {
  VITE_FIREBASE_API_KEY: clean(import.meta.env.VITE_FIREBASE_API_KEY),
  VITE_FIREBASE_AUTH_DOMAIN: clean(import.meta.env.VITE_FIREBASE_AUTH_DOMAIN),
  VITE_FIREBASE_PROJECT_ID: clean(import.meta.env.VITE_FIREBASE_PROJECT_ID),
  VITE_FIREBASE_STORAGE_BUCKET: clean(import.meta.env.VITE_FIREBASE_STORAGE_BUCKET),
  VITE_FIREBASE_MESSAGING_SENDER_ID: clean(import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID),
  VITE_FIREBASE_APP_ID: clean(import.meta.env.VITE_FIREBASE_APP_ID),
}

/** Names of required variables that are missing or empty. */
export const missingFirebaseEnv = Object.entries(ENV)
  .filter(([, value]) => !value)
  .map(([key]) => key)

export const isFirebaseConfigured = missingFirebaseEnv.length === 0

if (!isFirebaseConfigured) {
  console.error(
    `[NCBite] Firebase is not configured. Missing environment variables: ${missingFirebaseEnv.join(', ')}. ` +
      'Add them to .env.local (local) or Vercel → Settings → Environment Variables, then rebuild.',
  )
}

const firebaseConfig = {
  apiKey: ENV.VITE_FIREBASE_API_KEY,
  authDomain: ENV.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: ENV.VITE_FIREBASE_PROJECT_ID,
  storageBucket: ENV.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: ENV.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: ENV.VITE_FIREBASE_APP_ID,
}

// Initialise once (getApps guards against duplicate init during hot reload).
// Skipped entirely when unconfigured so the public homepage never crashes.
const app = isFirebaseConfigured ? (getApps().length ? getApp() : initializeApp(firebaseConfig)) : null

export const auth = app ? getAuth(app) : null
export const db = app ? getFirestore(app) : null
