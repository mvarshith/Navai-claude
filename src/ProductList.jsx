import { useState } from 'react'
import data from './CLothing_scarped_Data(1).json'
import Modal from './Modal'
import LoginGate from './auth/LoginGate'
import EnquiryForm from './Chatbot/components/EnquiryForm'
import CallForm from './Chatbot/components/CallForm'

function ProductList() {
  // The open popup: { type: 'enquiry', 'call' or 'sent', item }, or null
  const [popup, setPopup] = useState(null)
  const close = () => setPopup(null)
  const sent = () => setPopup({ ...popup, type: 'sent' })
  const product = popup && `${popup.item.product_name} - ${popup.item['Business Name']}`

  return (
    <div className='w-full px-4 pb-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
      {data.map((item) => (
        <div key={item.product_id} className='flex flex-col overflow-hidden rounded-2xl border border-emerald-100 bg-white text-slate-800'>
          <img loading='lazy' className='h-48 w-full bg-emerald-50 object-cover' src={item.image_url} alt={item.product_name} />
          <div className='flex flex-1 flex-col gap-1 p-4 text-sm'>
            <h3 className='text-base font-bold'>{item.product_name}</h3>
            <p className='text-slate-500'>{item['Business Name']}</p>
            <p className='text-lg font-bold text-emerald-800'>{item['Price per product']}<span className='text-sm font-normal text-slate-500'> / unit</span></p>
            <p>MOQ: {item['MOQ (Minimum Order Quantity)']}</p>
            <p>Material: {item.material}</p>
            <p>Rating: {item.Rating} · Customization: {item.Customize}</p>
            <div className='mt-auto grid grid-cols-2 gap-2 pt-3'>
              <button onClick={() => setPopup({ type: 'enquiry', item })} className='cursor-pointer rounded-lg bg-emerald-700 py-2.5 font-semibold text-white'>Enquiry</button>
              <button onClick={() => setPopup({ type: 'call', item })} className='cursor-pointer rounded-lg border border-emerald-700 py-2.5 font-semibold text-emerald-800'>Request call</button>
            </div>
          </div>
        </div>
      ))}

      {popup && (
        <Modal title={popup.type === 'call' ? 'Request a call' : 'Send enquiry'} onClose={close}>
          {popup.type === 'sent' ? (
            <p role='status'>Thanks! Our sales team will contact you.</p>
          ) : (
            <LoginGate>
              {popup.type === 'enquiry' ? (
                <EnquiryForm item={{ product, moq: parseInt(popup.item['MOQ (Minimum Order Quantity)'], 10) }} onChange={close} onSent={sent} />
              ) : (
                <CallForm product={product} onSent={sent} onCancel={close} />
              )}
            </LoginGate>
          )}
        </Modal>
      )}
    </div>
  )
}

export default ProductList
