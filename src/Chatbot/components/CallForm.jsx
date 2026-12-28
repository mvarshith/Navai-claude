import { useState } from 'react'
import sendToSales from '../../sendToSales'

const fields = [
  { name: 'name', label: 'Your name', type: 'text' },
  { name: 'phone', label: 'Phone / WhatsApp', type: 'tel' },
  { name: 'call_date', label: 'Call date', type: 'date' },
  { name: 'call_time', label: 'Call time (IST)', type: 'time' },
]

function CallForm({ product, onSent, onCancel }) {
  const [values, setValues] = useState({})
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  // Today's date as YYYY-MM-DD, so past days cannot be picked
  const today = new Date().toLocaleDateString('en-CA')

  async function handleSubmit(event) {
    event.preventDefault()
    setSending(true)
    setError('')
    try {
      await sendToSales({ subject: 'New sales call request', ...(product && { product }), ...values })
      onSent(values)
    } catch {
      setError('Could not send. Please try again.')
      setSending(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className='shrink-0 grid grid-cols-1 sm:grid-cols-2 gap-2 rounded-2xl border border-emerald-100 p-3 text-xs'>
      {fields.map((field) => (
        <label key={field.name} className='flex flex-col gap-1'>
          {field.label}
          <input required type={field.type} min={field.type === 'date' ? today : undefined}
            value={values[field.name] || ''}
            onChange={(event) => setValues({ ...values, [field.name]: event.target.value })}
            className='rounded-lg border border-emerald-200 px-3 py-1.5 text-sm' />
        </label>
      ))}
      {error && <p role='alert' className='text-red-700 sm:col-span-2'>{error}</p>}
      <button disabled={sending} className='cursor-pointer rounded-lg bg-emerald-700 py-2 font-semibold text-white'>
        {sending ? 'Sending...' : 'Book call'}
      </button>
      <button type='button' onClick={onCancel} className='cursor-pointer rounded-lg border border-emerald-200 py-2'>Cancel</button>
    </form>
  )
}

export default CallForm
