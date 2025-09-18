import React from 'react'
import { Link } from 'react-router-dom'

export default function Dashboard() {
  return (
    <div>
      <h2 className="text-3xl font-semibold mb-4">Welcome 👋</h2>
      <p className="mb-6">A hackathon-ready Youth Mental Wellness template — polished UI, routing, simple demo features.</p>

      <div className="grid sm:grid-cols-2 gap-4">
        <Link to="/chat" className="card hover:scale-[1.01] transition">Chatbot — friendly demo AI</Link>
        <Link to="/mood" className="card hover:scale-[1.01] transition">Mood Tracker — quick mood log + chart</Link>
        <Link to="/journal" className="card hover:scale-[1.01] transition">Journal — saves notes to localStorage</Link>
        <Link to="/memes" className="card hover:scale-[1.01] transition">Memes — show images from public/memes</Link>
      </div>
    </div>
)
}
