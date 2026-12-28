import { useEffect, useState } from 'react'
import { supabase } from '../supabase'

// 'buyer' or 'supplier', read from the database (users cannot change it)
function useRole(user) {
  const [profile, setProfile] = useState(null)
  const id = user?.id

  useEffect(() => {
    if (!id) return
    supabase.from('profiles').select('id, role').eq('id', id).maybeSingle()
      .then(({ data }) => setProfile(data))
  }, [id])

  return profile && profile.id === id ? profile.role : ''
}

export default useRole
