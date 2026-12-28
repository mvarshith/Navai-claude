import { useState } from 'react'
import { isConfigured, REQUIRE_LOGIN } from '../firebase'
import useUser from './useUser'
import LoginModal from './LoginModal'

// Shows its content, or asks for login first when REQUIRE_LOGIN is true
function LoginGate({ children }) {
  const user = useUser()
  const [open, setOpen] = useState(false)

  if (!REQUIRE_LOGIN || !isConfigured || user) return children

  return (
    <div className='shrink-0 rounded-2xl border border-emerald-100 p-3'>
      <button type='button' onClick={() => setOpen(true)} className='cursor-pointer rounded-lg bg-emerald-700 px-5 py-2 font-semibold text-white'>
        Log in to continue
      </button>
      {open && <LoginModal onClose={() => setOpen(false)} />}
    </div>
  )
}

export default LoginGate
