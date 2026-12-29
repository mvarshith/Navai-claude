import { useState } from 'react'
import sendToSales from '../../sendToSales'
import useSendAfterLogin from '../../auth/useSendAfterLogin'
import SuccessPopup from '../../SuccessPopup'

const productField = { name: 'product', label: 'Product', type: 'text' }

const fields = [
  { name: 'quantity', label: 'Quantity needed', type: 'number' },
  { name: 'budget_per_piece', label: 'Budget per piece (₹)', type: 'number' },
  { name: 'name', label: 'Your name', type: 'text' },
  { name: 'phone', label: 'Phone / WhatsApp', type: 'tel' },
  { name: 'email', label: 'Email', type: 'email' },
  { name: 'delivery_city', label: 'Delivery city', type: 'text' },
  { name: 'required_by', label: 'Required by', type: 'date' },
  { name: 'details', label: 'Fabric or other details (optional)', type: 'text', optional: true },
]

// item comes from the chatbot. Without it (Request Quote), the form asks for the product
function EnquiryForm({ item, onSent, onChange }) {
  const [values, setValues] = useState({})
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  const shownFields = item ? fields : [productField, ...fields]

  async function send() {
    setSending(true)
    setError('')
    try {
      await sendToSales({
        subject: `New enquiry: ${item?.product ?? values.product}`,
        ...(item && { product: item.product }),
        ...values,
      })
      setDone(true)
    } catch {
      setError('Could not send. Please check your internet and try again.')
      setSending(false)
    }
  }

  const [submit, loginPopup] = useSendAfterLogin(send)

  function handleSubmit(event) {
    event.preventDefault()
    submit()
  }

  return (
    <>
      <form onSubmit={handleSubmit} className='shrink-0 grid grid-cols-1 sm:grid-cols-2 gap-2 rounded-2xl border border-emerald-100 p-3 text-xs'>
        {item && (
          <p className='flex items-center justify-between gap-2 text-sm font-semibold sm:col-span-2'>
            {item.product}
            <button type='button' onClick={onChange} className='cursor-pointer text-emerald-800 underline'>Change</button>
          </p>
        )}
        {shownFields.map((field) => (
          <label key={field.name} className='flex flex-col gap-1'>
            {field.label}
            <input required={!field.optional} type={field.type} min={field.type === 'number' ? 1 : undefined}
              value={values[field.name] || ''}
              onChange={(event) => setValues({ ...values, [field.name]: event.target.value })}
              className='rounded-lg border border-emerald-200 px-3 py-1.5 text-sm' />
          </label>
        ))}
        {values.quantity && item && Number(values.quantity) < item.moq && (
          <p className='text-amber-800 sm:col-span-2'>Note: the minimum order for this product starts at {item.moq} units.</p>
        )}
        {error && <p role='alert' className='text-red-700 sm:col-span-2'>{error}</p>}
        <button disabled={sending || done} className='cursor-pointer self-end rounded-lg bg-emerald-700 py-2 font-semibold text-white'>
          {done ? 'Sent ✓' : sending ? 'Sending...' : 'Send enquiry'}
        </button>
      </form>
      {loginPopup}
      {done && <SuccessPopup onClose={() => onSent()} />}
    </>
  )
}

export default EnquiryForm
