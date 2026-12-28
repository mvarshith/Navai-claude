import { useState } from 'react'
import ChatInput from './components/ChatInput'
import ChatMessagesComp from './components/ChatMessagesComp'
import EnquiryForm from './components/EnquiryForm'
import CallForm from './components/CallForm'
import { CONTACT_EMAIL, PHONE } from '../contact'
import LoginGate from '../auth/LoginGate'
import { findProducts, typeOf } from './findProducts'

const chip = 'cursor-pointer rounded-full border border-emerald-200 bg-white px-4 py-2 hover:bg-emerald-50'

function ChatBot() {
  const [chatMessages, setChatMessages] = useState([])
  // step decides what shows under the messages
  const [step, setStep] = useState({ name: 'start' })

  function say(userText, botText, nextStep) {
    setChatMessages((old) => [
      ...old,
      ...(userText ? [{ sender: 'user', message: userText }] : []),
      { sender: 'robot', message: botText },
    ])
    setStep(nextStep)
  }

  function bookCall(userText = 'Book a sales call') {
    say(userText, 'Choose a date and time. Our sales team will call you.', { name: 'call' })
  }

  function search(text) {
    if (/e-?mail|mail id/i.test(text)) {
      say(text, `You can email us at ${CONTACT_EMAIL}`, step)
      return
    }
    const matches = findProducts(text)
    if (matches.length === 0) {
      if (/\bcall\b/i.test(text)) {
        bookCall(text)
        return
      }
      say(text, 'Sorry, we currently serve clothing only, such as T-shirts, shirts, kurtis and hoodies.', { name: 'other' })
      return
    }
    const types = [...new Set(matches.map(typeOf))]
    if (types.length === 1) {
      openForm(text, matches)
      return
    }
    say(text, 'Which type do you need?', { name: 'types', types, matches })
  }

  // Opens the enquiry form for the chosen products
  function openForm(userText, items) {
    const names = [...new Set(items.map((item) => item.product_name))]
    const product = names.length === 1 ? names[0] : typeOf(items[0])
    const moq = Math.min(...items.map((item) => parseInt(item['MOQ (Minimum Order Quantity)'], 10)))
    say(userText, 'Please share your requirement.', { name: 'form', item: { product, moq } })
  }

  function pickType(type) {
    openForm(type, step.matches.filter((item) => typeOf(item) === type))
  }

  return (
    <div id='chat' className='w-full max-w-2xl text-left text-sm'>
      {chatMessages.length > 0 && (
      <ChatMessagesComp chatMessages={chatMessages} step={step}>
        {step.name === 'types' && (
          <div className='flex flex-wrap gap-2'>
            {step.types.map((type) => (
              <button key={type} className={chip} onClick={() => pickType(type)}>{type}</button>
            ))}
          </div>
        )}

        {step.name === 'other' && (
          <div className='flex flex-wrap gap-2'>
            {['T-Shirt', 'Shirt', 'Kurti', 'Hoodie'].map((name) => (
              <button key={name} className={chip} onClick={() => search(name)}>{name}</button>
            ))}
            <button className={chip} onClick={() => bookCall()}>Book a sales call</button>
          </div>
        )}

        {step.name === 'call' && (
          <LoginGate>
            <CallForm
              onSent={(call) => say('', `Thanks! Our sales team will call you on ${call.call_date} at ${call.call_time}.`, { name: 'start' })}
              onCancel={() => say('Cancel', 'No problem. Search your product any time.', { name: 'start' })}
            />
          </LoginGate>
        )}

        {step.name === 'form' && (
          <LoginGate>
            <EnquiryForm
              key={step.item.product}
              item={step.item}
              onChange={() => say('Change product', 'No problem. Search your product again.', { name: 'start' })}
              onSent={() => say('', 'Thanks! Our sales team will contact you.', { name: 'start' })}
            />
          </LoginGate>
        )}
      </ChatMessagesComp>
      )}

      <ChatInput onSearch={search} />

      {chatMessages.length === 0 && (
        <div className='mt-3 flex flex-wrap justify-center gap-2'>
          {['T-Shirt', 'Shirt', 'Kurti', 'Hoodie'].map((name) => (
            <button key={name} className={chip} onClick={() => search(name)}>{name}</button>
          ))}
          <button className={`${chip} font-semibold text-emerald-800`} onClick={() => bookCall()}>Book a sales call</button>
          {PHONE && <a className={chip} href={`tel:${PHONE}`}>Call now</a>}
        </div>
      )}
    </div>
  )
}

export default ChatBot
