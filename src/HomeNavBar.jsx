import { useState } from 'react'
import NavaiLogo from './assets/Navai.png'
import { supabase } from './supabase'
import useUser from './auth/useUser'
import useRole from './auth/useRole'
import NewPassword from './auth/NewPassword'
import LoginModal from './auth/LoginModal'
import LoginGate from './auth/LoginGate'
import Modal from './Modal'
import EnquiryForm from './Chatbot/components/EnquiryForm'

function HomeNavBar() {
  const user = useUser()
  const role = useRole(user)
  // Which popup is open: 'login', 'quote', 'sent' or none
  const [popup, setPopup] = useState('')
  const close = () => setPopup('')

  return (
    <header className='flex flex-wrap items-center justify-between gap-4 px-[6%] py-3 bg-white border-b border-emerald-100'>
      <img src={NavaiLogo} alt='Navai' className='w-24' />
      <nav className='flex flex-wrap gap-6 text-sm font-semibold'>
        <a href='#categories'>Categories</a>
        <a href='#products'>Products</a>
        <a href='#services'>Services</a>
        <a href='#how'>How it works</a>
      </nav>
      <div className='flex flex-wrap items-center gap-3 text-sm font-semibold'>
        {user ? (
          <>
            <span className='max-w-40 truncate'>{user.user_metadata.full_name || user.email}</span>
            {role && <span className='rounded-full bg-emerald-50 px-3 py-1 capitalize text-emerald-800'>{role}</span>}
            <button onClick={() => supabase.auth.signOut()} className='cursor-pointer text-emerald-800'>Log out</button>
          </>
        ) : (
          <button onClick={() => setPopup('login')} className='cursor-pointer rounded-xl border border-emerald-700 px-5 py-3 text-emerald-800'>Log in / Sign up</button>
        )}
        <button onClick={() => setPopup('quote')} className='cursor-pointer rounded-xl bg-emerald-700 px-5 py-3 text-white'>Request Quote</button>
      </div>

      <NewPassword />
      {popup === 'login' && <LoginModal onClose={close} />}
      {(popup === 'quote' || popup === 'sent') && (
        <Modal title='Request a quote' onClose={close}>
          {popup === 'sent' ? (
            <p role='status'>Thanks! Our sales team will contact you.</p>
          ) : (
            <LoginGate>
              <EnquiryForm onSent={() => setPopup('sent')} />
            </LoginGate>
          )}
        </Modal>
      )}
    </header>
  )
}

export default HomeNavBar
