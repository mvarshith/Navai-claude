import { useState } from 'react'
import { supabase } from '../supabase'
import LoginModal from './LoginModal'

// Sends a form if the user is logged in. If not, asks them to log in, then sends it.
// What they typed stays in the form.
function useSendAfterLogin(send) {
  const [asking, setAsking] = useState(false)

  async function submit() {
    const { data } = await supabase.auth.getSession()
    if (data.session) await send()
    else setAsking(true)
  }

  const loginPopup = asking && (
    <LoginModal forRequest onClose={() => setAsking(false)} onSuccess={() => { setAsking(false); send() }} />
  )

  return [submit, loginPopup]
}

export default useSendAfterLogin
