import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

const canned = [
  { q: "restaurants near me", a: "Here are 3 top-rated places within 2 km." },
  { q: "best budget phones 2025", a: "Popular under ₹15k: Moto G75, Redmi Note 14." },
  { q: "upcoming long weekend trips", a: "Coorg, Wayanad, Hampi — all nearby options." }
]

export default function ChatDemo() {
  const [messages, setMessages] = useState([{ role: 'bino', text: "Hey! I’m Bino. Ask me anything." }])
  const [input, setInput] = useState('')
  const endRef = useRef(null)

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages])

  function send(text) {
    if (!text.trim()) return
    const pick = canned[Math.floor(Math.random() * canned.length)]
    setMessages(m => [...m, { role: 'you', text }, { role: 'bino', text: pick.a }])
    setInput('')
  }

  return (
    <div className="w-full max-w-xl mx-auto">
      <div className="rounded-2xl bg-white p-4 h-[400px] flex flex-col">
        <div className="flex-1 overflow-y-auto space-y-3">
          {messages.map((m, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
              className={m.role==='you' ? 'bg-indigo-600 text-white px-3 py-2 rounded-xl self-end' : 'bg-gray-100 px-3 py-2 rounded-xl self-start'}>
              {m.text}
            </motion.div>
          ))}
          <div ref={endRef} />
        </div>
        <form onSubmit={e => { e.preventDefault(); send(input)}} className="mt-2 flex gap-2">
          <input value={input} onChange={e=>setInput(e.target.value)} placeholder="Type a question…"
            className="flex-1 border rounded-lg px-2 py-1"/>
          <button type="submit" className="bg-indigo-600 text-white rounded-lg px-3">Send</button>
        </form>
      </div>
    </div>
  )
}
