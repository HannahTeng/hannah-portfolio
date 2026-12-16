'use client'

import { FormEvent } from 'react'

export default function ContactForm() {
  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = encodeURIComponent('Collaboration inquiry')
    const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`)
    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=hannahteng777@gmail.com&su=${subject}&body=${body}`,
      '_blank',
      'noopener,noreferrer',
    )
  }

  return (
    <form className="form" onSubmit={send}>
      <label>
        Name
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        Reply email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label className="wide">
        Message
        <textarea name="message" rows={5} required />
      </label>
      <div className="wide form-end">
        <button className="btn" type="submit">Send message</button>
        <p>Opens a draft in Gmail.</p>
      </div>
    </form>
  )
}
