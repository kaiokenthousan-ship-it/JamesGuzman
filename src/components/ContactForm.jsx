import { useState } from 'react'
import { profile } from '../data/profile.js'

const initial = { name: '', email: '', message: '' }

function validate({ name, email, message }) {
  const errors = {}
  if (name.trim().length < 2) errors.name = 'Please enter your name (at least 2 characters).'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Please enter a valid email address.'
  if (message.trim().length < 10) errors.message = 'Message should be at least 10 characters.'
  return errors
}

export default function ContactForm() {
  const [values, setValues] = useState(initial) // controlled inputs
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length > 0) return
    // No backend on GitHub Pages: open the visitor's email app with the message prefilled
    const subject = encodeURIComponent(`Portfolio message from ${values.name}`)
    const body = encodeURIComponent(`${values.message}\n\n— ${values.name} (${values.email})`)
    if (profile.links.email) {
      window.location.href = `${profile.links.email}?subject=${subject}&body=${body}`
    }
    setSent(true)
    setValues(initial)
  }

  const field = 'mt-1 w-full rounded-lg border bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-brand-500 dark:bg-slate-900'
  const border = (key) => (errors[key] ? 'border-red-500' : 'border-slate-300 dark:border-slate-700')

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/60">
      {[
        { key: 'name', label: 'Name', type: 'text' },
        { key: 'email', label: 'Email', type: 'email' },
      ].map(({ key, label, type }) => (
        <div key={key}>
          <label htmlFor={key} className="text-sm font-medium">{label}</label>
          <input id={key} name={key} type={type} value={values[key]} onChange={handleChange} className={`${field} ${border(key)}`} />
          {errors[key] && <p className="mt-1 text-sm text-red-600">{errors[key]}</p>}
        </div>
      ))}
      <div>
        <label htmlFor="message" className="text-sm font-medium">Message</label>
        <textarea id="message" name="message" rows="5" value={values.message} onChange={handleChange} className={`${field} ${border('message')}`} />
        {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message}</p>}
      </div>
      <button type="submit" className="w-full rounded-lg bg-brand-600 px-5 py-3 font-semibold text-white transition hover:bg-brand-700 sm:w-auto">Send message</button>
      {sent && (
        <p className="text-sm text-green-600">
          {profile.links.email
            ? 'Thanks! Your email app should open with the message ready to send.'
            : 'Thanks! Your message passed validation.'}
        </p>
      )}
    </form>
  )
}
