import { useState } from 'react'
import './Contact.css'

const email = 'abhishekyadav16448@gmail.com'
const year = new Date().getFullYear()
const profiles = [
  { name: 'GitHub', url: 'https://github.com/Abhishek-tech471' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/abhishek-yadav-991689242' },
  { name: 'Twitter', url: 'https://twitter.com/abhishekya82802' },
]

const feedback = {
  sent: 'Thanks for reaching out. Your message was sent.',
  pending: 'Your message is waiting for form activation. You can also email me directly.',
  error: 'Could not send your message. Try again or email me directly.',
}

function ContactForm() {
  const [status, setStatus] = useState('idle')
  const sending = status === 'sending'

  async function handleSubmit(event) {
    event.preventDefault()
    if (sending) return

    const form = event.currentTarget
    const data = new FormData(form)
    const message = data.get('message').trim()
    if (!message) {
      form.elements.message.setCustomValidity('Please write a message.')
      form.elements.message.reportValidity()
      return
    }

    setStatus('sending')
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: data.get('name').trim(),
          email: data.get('email').trim(),
          message,
          _subject: 'New portfolio inquiry',
          _honey: data.get('_honey'),
        }),
        signal: AbortSignal.timeout(15000),
      })
      const result = await response.json()
      if (response.ok && /activation/i.test(result.message)) {
        setStatus('pending')
      } else if (response.ok && (result.success === true || result.success === 'true')) {
        form.reset()
        setStatus('sent')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <form
      className="contact-form"
      action={`https://formsubmit.co/ajax/${email}`}
      method="post"
      onSubmit={handleSubmit}
      onInput={() => setStatus('idle')}
      aria-label="Send a message"
    >
      <label>
        <span className="eyebrow">Name</span>
        <input
          type="text"
          name="name"
          autoComplete="name"
          placeholder="Your name"
          pattern=".*\S.*"
          maxLength={100}
          required
          disabled={sending}
        />
      </label>
      <label>
        <span className="eyebrow">Email</span>
        <input
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@example.com"
          maxLength={254}
          required
          disabled={sending}
        />
      </label>
      <label className="contact-message">
        <span className="eyebrow">Message</span>
        <textarea
          name="message"
          rows={2}
          placeholder="Tell me about your project or question…"
          maxLength={3000}
          onInput={(event) => event.currentTarget.setCustomValidity('')}
          required
          disabled={sending}
        />
      </label>
      <input type="text" name="_honey" hidden autoComplete="off" tabIndex={-1} />
      <div className="contact-actions">
        <a href={`mailto:${email}`}>
          Email me <span className="arrow" aria-hidden="true" />
        </a>
        <button type="submit" disabled={sending}>
          {sending ? 'Sending…' : 'Send message'} <span className="arrow" aria-hidden="true" />
        </button>
      </div>
      <p className="contact-feedback" role="status">{feedback[status]}</p>
    </form>
  )
}

function Contact() {
  return (
    <footer className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="contact-layout page-width">
        <h2 id="contact-title">Let's build <span>together.</span></h2>
        <ContactForm />
      </div>
      <div className="contact-bottom page-width">
        <small>© {year} Abhishek Yadav</small>
        <div className="contact-links">
          {profiles.map(({ name, url }) => (
            <a key={name} href={url} target="_blank" rel="noreferrer">
              {name} <span className="arrow" aria-hidden="true" />
            </a>
          ))}
        </div>
        <a href="#home" className="back-to-top">
          Back to top <span className="arrow" aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}

export default Contact
