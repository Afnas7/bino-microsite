import React from 'react'
import ChatDemo from './components/ChatDemo'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="p-4 text-center font-bold text-xl text-indigo-600">Bino Awareness</header>
      <main className="px-4">
        <h1 className="text-3xl font-bold text-center mt-6">Search inside WhatsApp with Bino</h1>
        <p className="text-center mt-2 text-gray-600">Ask questions and get answers — all within WhatsApp.</p>
        <div className="mt-6"><ChatDemo/></div>
        <div className="mt-6 text-center">
          <a href="https://wa.me/" target="_blank" className="bg-green-600 text-white px-4 py-2 rounded-lg">Try on WhatsApp</a>
        </div>
      </main>
    </div>
  )
}
