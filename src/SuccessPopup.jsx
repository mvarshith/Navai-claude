import Modal from './Modal'

function SuccessPopup({ onClose }) {
  return (
    <Modal title='Request received' onClose={onClose}>
      <div role='status' className='flex flex-col items-center gap-3 text-center'>
        <span aria-hidden='true' className='flex h-16 w-16 items-center justify-center rounded-full bg-emerald-600 text-4xl text-white'>✓</span>
        <p className='text-lg font-bold'>Thank you!</p>
        <p>Our sourcing team will call you soon.</p>
        <button type='button' onClick={onClose} className='mt-2 w-full cursor-pointer rounded-lg bg-emerald-700 py-2.5 font-semibold text-white'>Done</button>
      </div>
    </Modal>
  )
}

export default SuccessPopup
