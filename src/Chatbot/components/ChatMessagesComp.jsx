import { useEffect, useRef } from 'react'
import ChatMessage from './ChatMessage'

function ChatMessagesComp({ chatMessages, step, children }) {
  const boxRef = useRef(null)
  // Forms open at full height on phones, so there is no scrolling inside a scroll
  const height = step.name === 'form' || step.name === 'call' ? 'sm:max-h-[26rem]' : 'max-h-[26rem]'

  // Scroll inside the chat box to the newest message
  useEffect(() => {
    const box = boxRef.current
    if (box) box.scrollTop = box.scrollHeight
  }, [chatMessages, step])

  return (
    <div ref={boxRef} aria-live='polite' className={`mb-3 ${height} overflow-y-auto rounded-3xl border border-emerald-100 bg-white p-4 flex flex-col gap-3`}>
      {chatMessages.map((chat, index) => (
        <ChatMessage key={index} message={chat.message} sender={chat.sender} />
      ))}
      {children}
    </div>
  )
}

export default ChatMessagesComp
