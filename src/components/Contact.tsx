import { useEffect, useState } from 'react'

const email = 'jolenek198@gmail.com'

export default function Contact() {
  const [feedback, setFeedback] = useState('')

  useEffect(() => {
    if (!feedback) return
    const timer = window.setTimeout(() => setFeedback(''), 2000)
    return () => window.clearTimeout(timer)
  }, [feedback])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setFeedback('Copied!')
    } catch {
      setFeedback('Select the address to copy it manually.')
    }
  }

  return (
    <div className="contact">
      <h2>Let's connect.</h2>
      <p>Always happy to connect!</p>
      <div className="contact-address">
        <span>{email}</span>
        <button type="button" aria-label="Copy email address" onClick={copyEmail}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
            <rect x="8" y="8" width="13" height="13" rx="3" />
            <path d="M15 5V4a2 2 0 0 0-2-2H5a3 3 0 0 0-3 3v8a2 2 0 0 0 2 2h1" />
          </svg>
        </button>
      </div>
      <div role="status">{feedback}</div>
      <div className="contact-actions">
        <a href={`mailto:${email}`}>Compose email <span aria-hidden="true">↗</span></a>
        <a href="https://www.linkedin.com/in/jolene-k/" target="_blank" rel="noopener noreferrer">
          LinkedIn <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  )
}
