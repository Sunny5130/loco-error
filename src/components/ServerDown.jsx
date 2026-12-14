import { useEffect, useState } from 'react'
import FallingLeaves from './FallingLeaves.jsx'

const DETAILS = {
  500: {
    label: 'HTTP 500 · Internal Server Error',
    note: 'The LocoPulse service stopped responding while handling the request.',
  },
  402: {
    label: 'HTTP 402 · Payment Required',
    note: 'The request quota for this LocoPulse workspace has been exhausted.',
  },
}

const RETRY_SECONDS = 30

export default function ServerDown({ statusCode = 500 }) {
  const detail = DETAILS[statusCode] ?? DETAILS[500]
  const [seconds, setSeconds] = useState(RETRY_SECONDS)

  useEffect(() => {
    const id = setInterval(() => {
      setSeconds((s) => (s <= 1 ? RETRY_SECONDS : s - 1))
    }, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <main className="page">
      <FallingLeaves />

      <div className="card">
        <img className="logo" src="./locopulse-logo.jpeg" alt="LocoPulse" />

        <span className="status-pill">
          <span className="dot" />
          {detail.label}
        </span>

        <h1 className="code">{statusCode}</h1>

        <h2 className="headline">LocoPulse Server Down</h2>

        <p className="message">
          Unable to handle many requests right now. The heartbeat of intelligent
          railways is catching its breath — please try again in a moment.
        </p>

        <p className="note">{detail.note}</p>

        <div className="actions">
          <button className="btn primary" onClick={() => window.location.reload()}>
            Retry now
          </button>
          <a className="btn ghost" href="mailto:support@locopulse.app">
            Contact support
          </a>
        </div>

        <p className="countdown">
          Auto-retry in <strong>{String(seconds).padStart(2, '0')}s</strong>
        </p>

        <div className="pulse-line" aria-hidden="true">
          <svg viewBox="0 0 600 60" preserveAspectRatio="none">
            <path
              d="M0 30h80l14-22 16 44 14-34 12 26 10-14h60l16-24 18 48 14-36 12 28 10-16h70l14-22 16 44 14-34 12 26 10-14h148"
              fill="none"
              stroke="#d93a26"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <p className="footer">
          Status code {statusCode} · LocoPulse · The Heartbeat of Intelligent Railways
        </p>
      </div>
    </main>
  )
}
