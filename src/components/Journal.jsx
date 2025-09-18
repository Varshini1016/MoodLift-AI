import React, { useState, useEffect } from 'react'

export default function Journal(){
  const [notes, setNotes] = useState(()=> {
    try { return JSON.parse(localStorage.getItem('notes')||'[]') } catch { return [] }
  })
  const [text, setText] = useState('')

  function save(){
    if(!text.trim()) return
    const n = [{id:Date.now(), text}, ...notes]
    setNotes(n)
    localStorage.setItem('notes', JSON.stringify(n))
    setText('')
  }

  function remove(id){
    const n = notes.filter(x=>x.id!==id)
    setNotes(n)
    localStorage.setItem('notes', JSON.stringify(n))
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Journal</h2>
      <textarea value={text} onChange={e=>setText(e.target.value)} className="w-full p-3 rounded mb-2" rows={4} placeholder="How was your day?"></textarea>
      <div className="flex gap-2 mb-4">
        <button onClick={save} className="px-4 py-2 rounded bg-indigo-600 text-white">Save</button>
        <button onClick={()=>{setText('')}} className="px-4 py-2 rounded border">Clear</button>
      </div>

      <div className="space-y-3">
        {notes.map(n=>(
          <div key={n.id} className="p-3 rounded bg-white/70">
            <div className="flex justify-between items-start">
              <div>{n.text}</div>
              <button onClick={()=>remove(n.id)} className="text-sm text-red-600">Delete</button>
            </div>
          </div>
        ))}
        {notes.length===0 && <div className="text-sm text-gray-600">No entries yet.</div>}
      </div>
    </div>
  )
}
