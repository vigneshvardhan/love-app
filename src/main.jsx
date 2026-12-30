import { useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import memories from './memories'
import './style.css'

const questions = ['Paapa, kocham kudha nek nen ante istam ledha?', 'Are you really sure?', 'Not even a little?', 'Think again, please?']

function App() {
  const dialog = useRef(null)
  const [count, setCount] = useState(0)
  const [open, setOpen] = useState(false)
  const [yes, setYes] = useState(false)
  const [icon, text, button] = memories[Math.max(count - 1, 0) % memories.length]
  const closed = count - (open ? 1 : 0)

  return (
    <>
      <main>
        <div id="face">{yes ? '🥰' : '🥺'}</div>
        <h1 aria-live="polite">{yes ? 'I knew it. I love you too!' : closed ? questions[(closed - 1) % 4] : 'Do you love me?'}</h1>
        {!yes && (
          <>
            <button id="yes" style={{ transform: `scale(${1 + Math.min(closed, 6) * 0.07})` }} onClick={() => setYes(true)}>Yes</button>
            <button id="no" onClick={() => { setCount(count + 1); setOpen(true); dialog.current.showModal() }}>No</button>
          </>
        )}
      </main>
      <dialog ref={dialog} id="pop" aria-labelledby="text" onClose={() => setOpen(false)}>
        <div className="photo">
          <div id="icon">{icon}</div>
          <p id="text">{text}</p>
          <button id="close" onClick={() => dialog.current.close()}>{button}</button>
        </div>
      </dialog>
      {yes && Array.from({ length: 60 }, (_, i) => (
        <span aria-hidden="true" key={i} className="heart" style={{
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
