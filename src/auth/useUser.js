import { useEffect, useState } from 'react'
import { supabase } from '../supabase'

// The logged-in user, or null
function useUser() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    // Also runs once at the start with the saved login
    const { data } = supabase.auth.onAuthStateChange((event, session) => setUser(session?.user ?? null))
    return () => data.subscription.unsubscribe()
  }, [])

  return user
}

export default useUser
