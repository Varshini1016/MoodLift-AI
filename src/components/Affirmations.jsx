import React, { useState } from 'react'
const list = [
  "I am enough.",
  "I choose progress over perfection.",
  "I am worthy of care and kindness.",
  "Small steps are still steps."
]

export default function Affirmations(){
  const [i, setI] = useState(0)
  function next(){ setI((i+1)%list.length) }
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Affirmations</h2>
      <div className="p-6 rounded-lg bg-white/80 text-center">
        <p className="text-lg mb-4">"{list[i]}"</p>
        <button onClick={next} className="px-4 py-2 rounded bg-pink-600 text-white">Next</button>
      </div>
    </div>
  )
}
