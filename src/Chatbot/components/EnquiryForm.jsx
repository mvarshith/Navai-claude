import { useState } from 'react'
import sendToSales from '../../sendToSales'

const fields = [
  { name: 'quantity', label: 'Quantity needed', type: 'number' },
  { name: 'budget_per_piece', label: 'Budget per piece (₹)', type: 'number' },
  { name: 'name', label: 'Your name', type: 'text' },
  { name: 'phone', label: 'Phone / WhatsApp', type: 'tel' },
  { name: 'email', label: 'Email', type: 'email' },
  { name: 'delivery_city', label: 'Delivery city', type: 'text' },
  { name: 'required_by', label: 'Required by', type: 'date' },
]

function EnquiryForm({ item, onSent }) {
  const [values, setValues] = useState({})
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  const moq = parseInt(item['MOQ (Minimum Order Quantity)'], 10)

  async function handleSubmit(event) {
    event.preventDefault()
    setSending(true)
    setError('')
    try {
      await sendToSales({
        subject: `New enquiry: ${item.product_name}`,
        product: item.product_name,
        product_id: item.product_id,
        ...values,
      })
      onSent()
    } catch {
      setError('Could not send. Please check your internet and try again.')
      setSending(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className='shrink-0 grid grid-cols-1 sm:grid-cols-2 gap-2 rounded-2xl border border-emerald-100 p-3 text-xs'>
      {fields.map((field) => (
        <label key={field.name} className='flex flex-col gap-1'>
          {field.label}
          <input required type={field.type} min={field.type === 'number' ? 1 : undefined}
            value={values[field.name] || ''}
            onChange={(event) => setValues({ ...values, [field.name]: event.target.value })}
            className='rounded-lg border border-emerald-200 px-3 py-1.5 text-sm' />
        </label>
      ))}
      {values.quantity && Number(values.quantity) < moq && (
        <p className='text-amber-800 sm:col-span-2'>Note: the minimum order for this product is {moq} units.</p>
      )}
      {error && <p role='alert' className='text-red-700 sm:col-span-2'>{error}</p>}
      <button disabled={sending} className='cursor-pointer self-end rounded-lg bg-emerald-700 py-2 font-semibold text-white'>
        {sending ? 'Sending...' : 'Send enquiry'}
      </button>
    </form>
  )
}

export default EnquiryForm
