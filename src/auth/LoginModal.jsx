import { useState } from 'react'
import { supabase } from '../supabase'
import Modal from '../Modal'

const messages = {
  invalid_credentials: 'Wrong email or password.',
  user_already_exists: 'This email already has an account. Please log in.',
  weak_password: 'Password must be at least 6 characters.',
  email_not_confirmed: 'Please confirm your email first.',
  over_email_send_rate_limit: 'Too many emails sent. Please try again later.',
}

const roles = [
  { value: 'buyer', title: 'Buyer', text: 'Find products' },
  { value: 'supplier', title: 'Supplier', text: 'List products' },
]

const input = 'rounded-lg border border-emerald-200 px-3 py-2'
const link = 'cursor-pointer text-emerald-800'

// forRequest: opened while sending a form, so it starts on signup as a buyer
function LoginModal({ onClose, onSuccess = onClose, forRequest = false }) {
  const [signup, setSignup] = useState(forRequest)
  const [role, setRole] = useState(forRequest ? 'buyer' : '')
  const [values, setValues] = useState({ full_name: '', mobile: '', email: '', password: '' })
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)

  const set = (name) => (event) => setValues({ ...values, [name]: event.target.value })

  async function handleSubmit(event) {
    event.preventDefault()
    const { email, password, full_name, mobile } = values
    setBusy(true)
    setStatus('')
    const { data, error } = signup
      ? await supabase.auth.signUp({ email, password, options: { data: { role, full_name, mobile } } })
      : await supabase.auth.signInWithPassword({ email, password })
    setBusy(false)
    if (error) setStatus(messages[error.code] || 'Something went wrong. Please try again.')
    else if (data.session) onSuccess()
    else setStatus('Check your email to confirm your account.')
  }

  async function resetPassword() {
    if (!values.email) return setStatus('Type your email first.')
    const { error } = await supabase.auth.resetPasswordForEmail(values.email, { redirectTo: window.location.origin })
    setStatus(error ? 'Could not send the email. Please try later.' : 'If this email has an account, a reset link has been sent.')
  }

  return (
    <Modal title={signup ? 'Create account' : 'Log in'} onClose={onClose}>
      <div className='flex flex-col gap-3 text-sm'>
        {forRequest && <p className='rounded-lg bg-emerald-50 p-3'>Log in or create an account to send your request. Your details are saved in the form.</p>}
        <form onSubmit={handleSubmit} className='flex flex-col gap-3'>
          {signup && (
            <>
              <fieldset className='grid grid-cols-2 gap-2'>
                <legend className='mb-2 font-semibold'>I want to join Navai as a</legend>
                {roles.map((option) => (
                  <label key={option.value} className='cursor-pointer rounded-xl border border-emerald-200 p-3 has-checked:bg-emerald-50 has-checked:border-emerald-700'>
                    <input type='radio' name='role' required value={option.value} checked={role === option.value}
                      onChange={() => setRole(option.value)} className='mr-2' />
                    <b>{option.title}</b>
                    <span className='block text-slate-600'>{option.text}</span>
                  </label>
                ))}
              </fieldset>
              <input required value={values.full_name} onChange={set('full_name')} aria-label='Your name' placeholder='Your name' className={input} />
              <input type='tel' required value={values.mobile} onChange={set('mobile')} aria-label='Mobile number' placeholder='Mobile number' className={input} />
            </>
          )}
          <input type='email' required value={values.email} onChange={set('email')} aria-label='Email' placeholder='Email' className={input} />
          <input type='password' required minLength={6} value={values.password} onChange={set('password')} aria-label='Password' placeholder='Password' className={input} />
          <button disabled={busy} className='cursor-pointer rounded-lg bg-emerald-700 py-2 font-semibold text-white'>
            {signup ? 'Sign up' : 'Log in'}
          </button>
        </form>
        {!signup && <button type='button' onClick={resetPassword} className={link}>Forgot password?</button>}
        <button type='button' onClick={() => { setSignup(!signup); setStatus('') }} className={link}>
          {signup ? 'I already have an account' : 'New here? Create an account'}
        </button>
        <p role='status'>{status}</p>
      </div>
    </Modal>
  )
}

export default LoginModal
