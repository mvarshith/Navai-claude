import { useEffect, useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '../firebase'

// The logged-in user, or null
function useUser() {
  const [user, setUser] = useState(auth?.currentUser ?? null)

  useEffect(() => {
    if (!auth) return
    return onAuthStateChanged(auth, setUser)
  }, [])

  return user
}

export default useUser
