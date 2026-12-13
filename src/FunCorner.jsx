import { useState } from 'react'
import { celebrate } from './effects.js'

function newSum() {
  const a = 1 + Math.floor(Math.random() * 9)
  const b = 1 + Math.floor(Math.random() * 9)
  const answer = a + b
  const choices = [answer, answer + 1, answer - 1].sort(() => Math.random() - 0.5)
  return { a, b, answer, choices }
}

export default function FunCorner({ alphabet }) {
  const [picked, setPicked] = useState(0)
  const [sum, setSum] = useState(newSum)
  const [stars, setStars] = useState(0)
  const [message, setMessage] = useState('Pick the right answer to win a star.')
  const [letter, word, emoji] = alphabet[picked]

  const answer = (n) => {
    if (n !== sum.answer) {
      setMessage('Nearly! Try once more. 💪')
      return
    }
    setStars(stars + 1)
    setMessage('Well done! ⭐')
    if ((stars + 1) % 5 === 0) celebrate()
    setSum(newSum())
  }

  return (
    <div className="play">
      <div className="card">
        <h3>Tap a letter</h3>
        <div className="tiles">
          {alphabet.map(([l], i) => (
            <button key={l} className="tile" aria-pressed={i === picked} onClick={() => setPicked(i)}>{l}</button>
          ))}
        </div>
        <p className="showcase" aria-live="polite">
          <span key={letter} aria-hidden="true">{emoji}</span>
          <strong>{letter}</strong> is for <strong>{word}</strong>
        </p>
      </div>
      <div className="card">
        <h3>Quick sums</h3>
        <p>Stars collected: <strong>{stars}</strong> ⭐</p>
        <p className="sum">{sum.a} + {sum.b} = ?</p>
        <div className="choices">
          {sum.choices.map((n) => (
            <button key={n} className="choice" onClick={() => answer(n)}>{n}</button>
          ))}
        </div>
        <p aria-live="polite">{message}</p>
      </div>
    </div>
  )
}
