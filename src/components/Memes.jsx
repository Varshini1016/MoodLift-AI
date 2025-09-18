import React, { useEffect, useState } from 'react'

export default function Memes(){
  const [images, setImages] = useState([])

  useEffect(()=> {
    // simple fetch from public folder listing is not available in dev server,
    // so we'll try common names; instruct users to add images in public/memes
    const sample = [
      '/memes/meme1.jpg',
      '/memes/meme2.jpg',
      '/memes/meme3.png'
    ]
    setImages(sample)
  }, [])

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Memes</h2>
      <p className="text-sm text-gray-600 mb-4">Put meme files into <code>public/memes/</code> (e.g. meme1.jpg)</p>
      <div className="grid sm:grid-cols-3 gap-4">
        {images.map((src, idx)=>(
          <div key={idx} className="rounded overflow-hidden bg-white/80 p-2">
            <img src={src} alt={`meme-${idx}`} className="w-full h-48 object-cover" onError={(e)=>{e.target.src='https://via.placeholder.com/400x300?text=Add+meme+to+public/memes'}} />
          </div>
        ))}
      </div>
    </div>
  )
}
