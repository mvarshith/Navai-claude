import { useState } from 'react'

function ChatInput({ onSearch }) {
  const [inputText, setInputText] = useState('')

  function sendMessage(event) {
    event.preventDefault()
    if (!inputText.trim()) return
    onSearch(inputText.trim())
    setInputText('')
  }

  return (
    <form onSubmit={sendMessage} className='flex items-center gap-2 rounded-full border border-emerald-200 bg-white p-2 shadow-md'>
      <input value={inputText} onChange={(event) => setInputText(event.target.value)}
        aria-label='Search your product' placeholder='Search your product'
        className='min-w-0 flex-1 bg-transparent px-4 py-2 text-base' />
      <button aria-label='Search' className='h-11 w-11 cursor-pointer rounded-full bg-emerald-700 text-xl text-white'>↑</button>
    </form>
  )
}

export default ChatInput
