import { useState } from 'react'
import Field from './ui/Field.jsx'
import TextInput from './ui/TextInput.jsx'
import TextArea from './ui/TextArea.jsx'
import Select from './ui/Select.jsx'
import Button from './ui/Button.jsx'
import { submitContact } from '../lib/api.js'

const SERVICE_OPTIONS = [
  'Web & Digital Presence',
  'Marketing & Growth',
  'Creative & Branding',
  'Software & Automation',
  'Not sure yet',
]

const EMPTY_VALUES = {
  name: '',
  email: '',
  phone: '',
  business_name: '',
  service_interest: '',
  message: '',
  website: '',
}

export default function ContactForm() {
  const [values, setValues] = useState(EMPTY_VALUES)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success | error

  function update(field) {
    return (e) => setValues((v) => ({ ...v, [field]: e.target.value }))
  }

  function validate() {
    const next = {}
    if (!values.name.trim()) next.name = 'Enter your name.'
    if (!values.email.trim()) next.email = 'Enter your email address.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      next.email = 'Enter a valid email address.'
    }
    if (!values.message.trim()) next.message = 'Tell us a bit about what you need.'
    return next
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const validation = validate()
    setErrors(validation)
    if (Object.keys(validation).length > 0) return

    setStatus('submitting')
    try {
      await submitContact(values)
      setStatus('success')
      setValues(EMPTY_VALUES)
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="content-reveal rounded-leaf border border-paper-edge bg-paper-bright p-8">
        <h3 className="font-display text-h3 text-ink">Message sent.</h3>
        <p className="mt-3 text-body-lg text-ink-soft">
          Thanks for reaching out — we'll get back to you soon.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      {/* Honeypot — invisible to people, catnip to bots. Rejected server-side. */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website">Leave this field blank</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={update('website')}
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Name" htmlFor="name" error={errors.name}>
          <TextInput
            id="name"
            value={values.name}
            onChange={update('name')}
            error={!!errors.name}
          />
        </Field>
        <Field label="Email" htmlFor="email" error={errors.email}>
          <TextInput
            id="email"
            type="email"
            value={values.email}
            onChange={update('email')}
            error={!!errors.email}
          />
        </Field>
        <Field label="Phone (optional)" htmlFor="phone">
          <TextInput id="phone" value={values.phone} onChange={update('phone')} />
        </Field>
        <Field label="Business name (optional)" htmlFor="business_name">
          <TextInput
            id="business_name"
            value={values.business_name}
            onChange={update('business_name')}
          />
        </Field>
      </div>

      <Field label="What do you need help with?" htmlFor="service_interest">
        <Select
          id="service_interest"
          value={values.service_interest}
          onChange={update('service_interest')}
        >
          <option value="">Select an area (optional)</option>
          {SERVICE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </Select>
      </Field>

      <Field label="Message" htmlFor="message" error={errors.message}>
        <TextArea
          id="message"
          value={values.message}
          onChange={update('message')}
          error={!!errors.message}
          placeholder="Tell us a bit about your business and what you need."
        />
      </Field>

      {status === 'error' && (
        <p className="text-small text-red-ink">
          Something went wrong sending your message. Please try again in a moment.
        </p>
      )}

      <div>
        <Button type="submit" disabled={status === 'submitting'}>
          {status === 'submitting' ? 'Sending…' : 'Send message'}
        </Button>
      </div>
    </form>
  )
}
