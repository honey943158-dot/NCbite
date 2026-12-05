// Friendly messages for Firebase Auth + Firestore error codes.
// Setup-related errors say exactly which Firebase Console setting to fix.
const MESSAGES = {
  // Credentials
  'auth/invalid-credential': 'Incorrect email or password.',
  'auth/invalid-login-credentials': 'Incorrect email or password.',
  'auth/wrong-password': 'Incorrect email or password.',
  'auth/user-not-found': 'No account found with this email. Please sign up first.',
  'auth/invalid-email': 'Please enter a valid email address.',
  'auth/missing-email': 'Please enter your email address.',
  'auth/missing-password': 'Please enter your password.',
  'auth/email-already-in-use': 'An account with this email already exists. Try logging in instead.',
  'auth/weak-password': 'Password must be at least 6 characters.',
  'auth/user-disabled': 'This account has been disabled. Please contact the admin.',
  'auth/too-many-requests': 'Too many attempts. Please wait a few minutes and try again.',
  'auth/network-request-failed': 'Network error. Check your internet connection and try again.',

  // Project setup problems (Firebase Console / Vercel)
  'auth/configuration-not-found':
    'Firebase Authentication is not set up for this project. In Firebase Console open Authentication and click "Get started", then enable Email/Password.',
  'auth/operation-not-allowed':
    'Email/Password sign-in is disabled. Enable it in Firebase Console → Authentication → Sign-in method.',
  'auth/admin-restricted-operation':
    'New sign-ups are blocked for this Firebase project. Allow user sign-up in Firebase Console → Authentication → Settings → User actions.',
  'auth/invalid-api-key':
    'The Firebase API key is invalid. Check VITE_FIREBASE_API_KEY in Vercel and redeploy.',
  'auth/api-key-not-valid.-please-pass-a-valid-api-key.':
    'The Firebase API key is invalid. Check VITE_FIREBASE_API_KEY in Vercel and redeploy.',
  'auth/unauthorized-domain':
    'This website domain is not authorised. Add it in Firebase Console → Authentication → Settings → Authorized domains.',
  'auth/requests-from-referer-are-blocked':
    'The Firebase API key is restricted for this domain. Allow this domain for the key in Google Cloud Console → Credentials.',
  'auth/app-not-authorized': 'This app is not authorised for the Firebase project. Check the VITE_FIREBASE_* values.',
  'auth/internal-error': 'Firebase returned an internal error. Please try again in a moment.',

  // Firestore (profile save / load)
  'permission-denied':
    'Your profile could not be saved or read (permission denied). Make sure the latest firestore.rules are published in Firebase Console → Firestore → Rules.',
  'not-found':
    'The Firestore database was not found. Create it in Firebase Console → Firestore Database → Create database.',
  'failed-precondition':
    'The Firestore database is not ready. Create it in Firebase Console → Firestore Database → Create database.',
  unavailable: 'Could not reach the database. Check your connection and try again.',
  'deadline-exceeded': 'The database took too long to respond. Please try again.',
}

/** Friendly message for a Firebase error. */
export function getAuthErrorMessage(error) {
  const code = error?.code
  if (code && MESSAGES[code]) return MESSAGES[code]
  // Firebase v10+ sometimes embeds the API-key problem only in the message text
  if (/api-key-not-valid|invalid-api-key/i.test(error?.message ?? '')) return MESSAGES['auth/invalid-api-key']
  return 'Something went wrong. Please try again.'
}

/** Short error code shown under the message to make support/debugging easier. */
export function getErrorCode(error) {
  return error?.code ?? null
}
