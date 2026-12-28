import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'

// Paste your Firebase web app config here (Firebase console > Project settings > Your apps)
const firebaseConfig = {
  apiKey: '',
  authDomain: '',
  projectId: '',
  appId: '',
}

// false: visitors can send forms without logging in. true: they must log in first
export const REQUIRE_LOGIN = false

export const isConfigured = Boolean(firebaseConfig.apiKey)
export const auth = isConfigured ? getAuth(initializeApp(firebaseConfig)) : null
