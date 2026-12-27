function ChatMessage({ message, sender }) {
  const isUser = sender === 'user'
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <p className={`max-w-[85%] rounded-2xl px-4 py-3 ${isUser ? 'bg-emerald-50 py-2' : '!px-0 py-1'}`}>{message}</p>
    </div>
  )
}

export default ChatMessage
