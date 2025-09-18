import React, { useState } from 'react'

const canned = [
  "Hey — I'm here to listen. What's on your mind?",
  "That sounds tough. Would you like a breathing exercise?",
  "You're doing your best — and that's enough today.",
  "Can you tell me one small win from today?"
]

export default function Chatbot(){
  const [messages, setMessages] = useState([{from:'bot', text:'Hi! I am your demo mental wellness buddy.'}])
  const [input, setInput] = useState('')

  function send(){
    if(!input.trim()) return
    setMessages(m=>[...m,{from:'user', text: input}])
    setInput('')
    // dummy bot reply
    setTimeout(()=> {
      const reply = canned[Math.floor(Math.random()*canned.length)]
      setMessages(m=>[...m,{from:'bot', text: reply}])
    }, 600)
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Chatbot</h2>
      <div className="max-h-64 overflow-auto mb-4 p-3 border rounded">
        {messages.map((m,i)=>(
          <div key={i} className={`mb-2 ${m.from==='bot'?'text-left':'text-right'}`}>
            <div className="inline-block px-3 py-1 rounded-md bg-white/70">{m.text}</div>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <input value={input} onChange={e=>setInput(e.target.value)} className="flex-1 px-3 py-2 rounded" placeholder="Write a message..." />
        <button onClick={send} className="px-4 py-2 rounded bg-indigo-600 text-white">Send</button>
      </div>
    </div>
  )
}
