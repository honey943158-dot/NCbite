const MESSAGES = {
  'auth/invalid-credential': 'Incorrect email or password.',
  'auth/wrong-password': 'Incorrect email or password.',
  'auth/user-not-found': 'Incorrect email or password.',
  'auth/invalid-email': 'Please enter a valid email address.',
  'auth/missing-password': 'Please enter your password.',
  'auth/email-already-in-use': 'An account with this email already exists. Try logging in instead.',
  'auth/weak-password': 'Password must be at least 6 characters.',
  'auth/too-many-requests': 'Too many attempts. Please wait a moment and try again.',
  'auth/network-request-failed': 'Network error. Check your connection and try again.',
  'auth/user-disabled': 'This account has been disabled. Please contact the admin.',
  'auth/operation-not-allowed': 'Email/password sign-in is not enabled in Firebase yet.',
  'permission-denied': 'We could not save your profile (permission denied). Please contact the admin.',
}

export function getAuthErrorMessage(error) {
  return MESSAGES[error?.code] ?? 'Something went wrong. Please try again.'
}
