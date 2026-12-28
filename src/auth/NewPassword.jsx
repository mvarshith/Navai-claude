import { useEffect, useState } from 'react'
import { supabase } from '../supabase'
import Modal from '../Modal'

// Opens when someone arrives from the "reset password" email link
function NewPassword() {
  const [open, setOpen] = useState(false)
  const [password, setPassword] = useState('')
  const [status, setStatus] = useState('')

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'PASSWORD_RECOVERY') setOpen(true)
    })
    return () => data.subscription.unsubscribe()
  }, [])

  async function handleSubmit(event) {
    event.preventDefault()
    const { error } = await supabase.auth.updateUser({ password })
    setStatus(error ? 'Could not save. Please use a different password.' : 'Your password has been changed.')
  }

  if (!open) return null

  return (
    <Modal title='Set a new password' onClose={() => setOpen(false)}>
      <form onSubmit={handleSubmit} className='flex flex-col gap-3 text-sm'>
        <input type='password' required minLength={6} value={password} onChange={(event) => setPassword(event.target.value)}
          aria-label='New password' placeholder='New password' className='rounded-lg border border-emerald-200 px-3 py-2' />
        <button className='cursor-pointer rounded-lg bg-emerald-700 py-2 font-semibold text-white'>Save password</button>
        <p role='status'>{status}</p>
      </form>
    </Modal>
  )
}

export default NewPassword
