import { useState } from 'react'
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
} from 'firebase/auth'
import { auth, isConfigured } from '../firebase'
import Modal from '../Modal'

const messages = {
  'auth/invalid-credential': 'Wrong email or password.',
  'auth/email-already-in-use': 'This email already has an account. Please log in.',
  'auth/weak-password': 'Password must be at least 6 characters.',
  'auth/popup-closed-by-user': 'Google sign-in was closed. Please try again.',
}

const input = 'rounded-lg border border-emerald-200 px-3 py-2'

function LoginModal({ onClose }) {
  const [signup, setSignup] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)

  async function run(action, doneMessage) {
    setBusy(true)
    setStatus('')
    try {
      await action()
      if (doneMessage) setStatus(doneMessage)
      else onClose()
    } catch (error) {
      setStatus(messages[error.code] || 'Something went wrong. Please try again.')
    }
    setBusy(false)
  }

  function handleSubmit(event) {
    event.preventDefault()
    const action = signup ? createUserWithEmailAndPassword : signInWithEmailAndPassword
    run(() => action(auth, email, password))
  }

  function resetPassword() {
    if (!email) return setStatus('Type your email first.')
    run(() => sendPasswordResetEmail(auth, email), 'If this email has an account, a reset link has been sent.')
  }

  return (
    <Modal title={signup ? 'Create account' : 'Log in'} onClose={onClose}>
      {!isConfigured ? (
        <p>Login is not set up yet. Please check back soon.</p>
      ) : (
        <div className='flex flex-col gap-3 text-sm'>
          <form onSubmit={handleSubmit} className='flex flex-col gap-3'>
            <input type='email' required value={email} onChange={(event) => setEmail(event.target.value)}
              aria-label='Email' placeholder='Email' className={input} />
            <input type='password' required minLength={6} value={password} onChange={(event) => setPassword(event.target.value)}
              aria-label='Password' placeholder='Password' className={input} />
            <button disabled={busy} className='cursor-pointer rounded-lg bg-emerald-700 py-2 font-semibold text-white'>
              {signup ? 'Sign up' : 'Log in'}
            </button>
          </form>
          <button type='button' disabled={busy} onClick={() => run(() => signInWithPopup(auth, new GoogleAuthProvider()))}
            className='cursor-pointer rounded-lg border border-emerald-200 py-2 font-semibold'>
            Continue with Google
          </button>
          {!signup && <button type='button' onClick={resetPassword} className='cursor-pointer text-emerald-800'>Forgot password?</button>}
          <button type='button' onClick={() => { setSignup(!signup); setStatus('') }} className='cursor-pointer text-emerald-800'>
            {signup ? 'I already have an account' : 'New here? Create an account'}
          </button>
          <p role='status'>{status}</p>
        </div>
      )}
    </Modal>
  )
}

export default LoginModal
