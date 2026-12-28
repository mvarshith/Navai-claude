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
  const [menu, setMenu] = useState(false)

  function open(name) {
    setMenu(false)
    setPopup(name)
  }

  return (
    <header className='flex flex-wrap items-center justify-between gap-x-4 px-4 lg:px-[6%] py-3 bg-white border-b border-emerald-100'>
      <img src={NavaiLogo} alt='Navai' className='w-20 lg:w-24' />

      <div className='flex items-center gap-2 lg:order-3'>
        <button onClick={() => open('quote')} className='cursor-pointer rounded-xl bg-emerald-700 px-4 py-2 lg:px-5 lg:py-3 text-sm font-semibold text-white'>Request Quote</button>
        <button onClick={() => setMenu(!menu)} aria-label='Menu' aria-expanded={menu}
          className='h-10 w-10 cursor-pointer rounded-xl border border-emerald-200 text-xl lg:hidden'>{menu ? '×' : '☰'}</button>
      </div>

      {/* Phones: hidden until the menu button is tapped. Big screens: always visible */}
      <div className={`${menu ? 'flex' : 'hidden'} w-full flex-col gap-3 pt-3 text-sm font-semibold lg:order-2 lg:flex lg:w-auto lg:flex-1 lg:flex-row lg:items-center lg:justify-between lg:pt-0`}>
        <nav onClick={() => setMenu(false)} className='flex flex-col lg:mx-auto lg:flex-row lg:gap-6'>
          <a href='#categories' className='py-2'>Categories</a>
          <a href='#products' className='py-2'>Products</a>
          <a href='#services' className='py-2'>Services</a>
          <a href='#how' className='py-2'>How it works</a>
        </nav>
        {user ? (
          <div className='flex flex-wrap items-center gap-3'>
            <span className='max-w-40 truncate'>{user.user_metadata.full_name || user.email}</span>
            {role && <span className='rounded-full bg-emerald-50 px-3 py-1 capitalize text-emerald-800'>{role}</span>}
            <button onClick={() => supabase.auth.signOut()} className='cursor-pointer text-emerald-800'>Log out</button>
          </div>
        ) : (
          <button onClick={() => open('login')} className='cursor-pointer rounded-xl border border-emerald-700 px-5 py-2 lg:py-3 text-emerald-800'>Log in / Sign up</button>
        )}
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
