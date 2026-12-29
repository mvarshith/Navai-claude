import { useEffect, useRef } from 'react'

// A popup window. The Esc key and the × button close it
function Modal({ title, onClose, children }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog.open) dialog.showModal()
  }, [])

  return (
    <dialog ref={ref} aria-label={title}
      // A popup can open on top of another, so react only to this one closing
      onClose={(event) => event.target === event.currentTarget && onClose()}
      className='m-auto w-[min(92vw,32rem)] max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-5 text-left text-slate-800 backdrop:bg-slate-900/40'>
      <div className='mb-4 flex items-center justify-between gap-4'>
        <h2 className='text-xl font-bold'>{title}</h2>
        <button type='button' aria-label='Close' onClick={onClose} className='cursor-pointer px-2 text-2xl'>×</button>
      </div>
      {children}
    </dialog>
  )
}

export default Modal
