import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import memories from './memories'
import './style.css'

const questions = ['Now do you love me?', 'Are you really sure?', 'Not even a little?', 'Think again, please?']

function App() {
  const [count, setCount] = useState(0)
  const [open, setOpen] = useState(false)
  const [yes, setYes] = useState(false)
  const [icon, text, button] = memories[Math.max(count - 1, 0) % memories.length]
  const closed = count - (open ? 1 : 0)

  return (
    <>
      <main>
        <div id="face">{yes ? '🥰' : '🥺'}</div>
        <h1>{yes ? 'I knew it. I love you too!' : closed ? questions[(closed - 1) % 4] : 'Do you love me?'}</h1>
        {!yes && (
          <>
            <button id="yes" style={{ transform: `scale(${1 + Math.min(closed, 6) * 0.07})` }} onClick={() => setYes(true)}>Yes</button>
            <button id="no" onClick={() => { setCount(count + 1); setOpen(true) }}>No</button>
          </>
        )}
      </main>
      <div id="pop" className={open ? 'on' : ''} role="dialog" aria-modal="true">
        <div className="photo">
          <div id="icon">{icon}</div>
          <p id="text">{text}</p>
          <button id="close" onClick={() => setOpen(false)}>{button}</button>
        </div>
      </div>
      {yes && Array.from({ length: 60 }, (_, i) => (
        <span key={i} className="heart" style={{
          left: `${(i * 37) % 100}vw`,
          fontSize: 16 + (i * 7) % 24,
          top: -60,
          animationDelay: `${(i % 20) / 10}s`,
        }}>{['❤️', '💕', '💖'][i % 3]}</span>
      ))}
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
