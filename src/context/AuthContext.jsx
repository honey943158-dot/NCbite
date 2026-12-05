import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import {
  createUserWithEmailAndPassword,
  deleteUser,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { doc, onSnapshot, serverTimestamp, setDoc } from 'firebase/firestore'
import { auth, db, isFirebaseConfigured } from '../firebase/config.js'
import { ROLES } from '../utils/roles.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null) // Firebase Auth user
  const [profile, setProfile] = useState(null) // Firestore users/{uid} document
  const [profileError, setProfileError] = useState(null) // why the profile couldn't load
  const [loading, setLoading] = useState(isFirebaseConfigured)
  const unsubProfile = useRef(() => {})

  useEffect(() => {
    if (!isFirebaseConfigured) return undefined

    const unsubAuth = onAuthStateChanged(auth, (firebaseUser) => {
      unsubProfile.current()
      unsubProfile.current = () => {}
      setUser(firebaseUser)
      setProfileError(null)

      if (!firebaseUser) {
        setProfile(null)
        setLoading(false)
        return
      }

      setLoading(true)
      // Live listener: the role always comes from Firestore, never from the client.
      unsubProfile.current = onSnapshot(
        doc(db, 'users', firebaseUser.uid),
        (snap) => {
          setProfile(snap.exists() ? { id: snap.id, ...snap.data() } : null)
          setProfileError(null)
          setLoading(false)
        },
        (error) => {
          console.error('[NCBite] Failed to load profile:', error.code, error.message)
          setProfile(null)
          setProfileError(error)
          setLoading(false)
        },
      )
    })

    return () => {
      unsubProfile.current()
      unsubAuth()
    }
  }, [])

  const login = useCallback(
    (email, password) => signInWithEmailAndPassword(auth, email.trim(), password),
    [],
  )

  // Public signup always creates a Student. Firestore rules reject any other role.
  const signup = useCallback(async ({ name, email, password }) => {
    const { user: newUser } = await createUserWithEmailAndPassword(auth, email.trim(), password)
    try {
      await updateProfile(newUser, { displayName: name })
      await setDoc(doc(db, 'users', newUser.uid), {
        name,
        email: newUser.email,
        role: ROLES.STUDENT,
        createdAt: serverTimestamp(),
      })
    } catch (error) {
      console.error('[NCBite] Failed to create profile:', error.code, error.message)
      // Don't leave an auth account without a profile behind.
      await deleteUser(newUser).catch(() => {})
      throw error
    }
  }, [])

  const logout = useCallback(async () => {
    unsubProfile.current()
    unsubProfile.current = () => {}
    await signOut(auth)
  }, [])

  // Memoised so consumers only re-render when auth state actually changes.
  const value = useMemo(
    () => ({
      user,
      profile,
      profileError,
      role: profile?.role ?? null,
      loading,
      isConfigured: isFirebaseConfigured,
      login,
      signup,
      logout,
    }),
    [user, profile, profileError, loading, login, signup, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
