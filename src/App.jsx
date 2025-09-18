import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Dashboard from './components/Dashboard'
import Chatbot from './components/Chatbot'
import MoodTracker from './components/MoodTracker'
import Journal from './components/Journal'
import Affirmations from './components/Affirmations'
import Memes from './components/Memes'

export default function App() {
  return (
    <div className="min-h-screen p-6">
      <nav className="max-w-5xl mx-auto mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Youth Mental Wellness</h1>
        <ul className="flex gap-3">
          <li><Link to="/" className="px-3 py-1 rounded hover:bg-white/40">Dashboard</Link></li>
          <li><Link to="/chat" className="px-3 py-1 rounded hover:bg-white/40">Chatbot</Link></li>
          <li><Link to="/mood" className="px-3 py-1 rounded hover:bg-white/40">Mood</Link></li>
          <li><Link to="/journal" className="px-3 py-1 rounded hover:bg-white/40">Journal</Link></li>
          <li><Link to="/aff" className="px-3 py-1 rounded hover:bg-white/40">Affirmations</Link></li>
          <li><Link to="/memes" className="px-3 py-1 rounded hover:bg-white/40">Memes</Link></li>
        </ul>
      </nav>

      <main className="max-w-5xl mx-auto">
        <div className="card">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/chat" element={<Chatbot />} />
            <Route path="/mood" element={<MoodTracker />} />
            <Route path="/journal" element={<Journal />} />
            <Route path="/aff" element={<Affirmations />} />
            <Route path="/memes" element={<Memes />} />
          </Routes>
        </div>
      </main>
    </div>
  )
}
