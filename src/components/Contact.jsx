import { useState } from 'react'

const contacts = [
  {
    name: 'Itay Ben Ner',
    role: 'Software & Technology Consulting',
    email: 'itay@irbconsultant.com',
  },
  {
    name: 'Reut Ben Ner',
    role: 'Finance & Accounting Consulting',
    email: 'reut@irbconsultant.com',
  },
]

function CopyIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  )
}

function execCommandFallback(text) {
  const el = document.createElement('textarea')
  el.value = text
  el.style.position = 'fixed'
  el.style.opacity = '0'
  document.body.appendChild(el)
  el.focus()
  el.select()
  try {
    document.execCommand('copy')
  } finally {
    document.body.removeChild(el)
  }
  return Promise.resolve()
}

function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    // Falls back if clipboard API rejects (e.g. iframe without clipboard-write permission)
    return navigator.clipboard.writeText(text).catch(() => execCommandFallback(text))
  }
  return execCommandFallback(text)
}

function ContactLine({ c }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    copyToClipboard(c.email).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <li className="contact-line reveal">
      <span className="rule" aria-hidden="true" />
      <p className="contact-who">
        <span className="contact-name">{c.name}</span>
        <span className="contact-role">{c.role}</span>
      </p>
      <a href={`mailto:${c.email}`} className="contact-email">{c.email}</a>
      <button className="copy-btn" onClick={handleCopy} aria-label={`Copy ${c.email} to clipboard`}>
        <CopyIcon />
        <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
      </button>
    </li>
  )
}

export default function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-h">
      <div className="wrap">
        <h2 id="contact-h" className="contact-heading">Talk to the right person.</h2>
        <ul className="contact-list">
          {contacts.map((c) => (
            <ContactLine key={c.email} c={c} />
          ))}
        </ul>
      </div>
    </section>
  )
}
