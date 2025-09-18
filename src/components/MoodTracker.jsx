import React, { useState, useEffect, useRef } from 'react'
import { Chart, registerables } from 'chart.js'
Chart.register(...registerables)

export default function MoodTracker(){
  const [entries, setEntries] = useState(()=> {
    try { return JSON.parse(localStorage.getItem('moods')||'[]') } catch { return [] }
  })
  const [mood, setMood] = useState(5)
  const chartRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(()=> {
    if(!canvasRef.current) return
    if(chartRef.current) chartRef.current.destroy()
    chartRef.current = new Chart(canvasRef.current, {
      type: 'line',
      data: {
        labels: entries.map((e,i)=> new Date(e.t).toLocaleString()),
        datasets: [{ label: 'Mood', data: entries.map(e=>e.v), fill:false, tension:0.3 }]
      },
      options: { responsive:true, maintainAspectRatio:false }
    })
  }, [entries])

  function add(){
    const e = {t: Date.now(), v: Number(mood)}
    const n = [...entries, e]
    setEntries(n)
    localStorage.setItem('moods', JSON.stringify(n))
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Mood Tracker</h2>
      <div className="mb-4">
        <input type="range" min="1" max="10" value={mood} onChange={e=>setMood(e.target.value)} />
        <div className="mt-2">Selected mood: <strong>{mood}</strong></div>
        <button onClick={add} className="mt-2 px-4 py-2 rounded bg-green-600 text-white">Add Mood</button>
      </div>

      <div style={{height:300}}>
        <canvas ref={canvasRef}></canvas>
      </div>
    </div>
  )
}
