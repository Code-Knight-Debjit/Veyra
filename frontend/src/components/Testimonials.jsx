import { useEffect, useState } from 'react'
import Section from './ui/Section.jsx'
import Container from './ui/Container.jsx'
import Icon from './ui/Icon.jsx'
import { getTestimonials } from '../lib/api.js'

// Renders nothing — not even its own heading — when the API returns an
// empty list. The standard this system holds itself to for anything
// requiring proof VEYRA doesn't have yet (DESIGN.md rule #2). Never
// replace the empty branch with placeholder quotes.
export default function Testimonials() {
  const [testimonials, setTestimonials] = useState([])

  useEffect(() => {
    let active = true
    getTestimonials()
      .then((data) => {
        if (active) setTestimonials(data)
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  if (testimonials.length === 0) return null

  return (
    <Section tone="leaf">
      <Container>
        <h2 className="font-display text-h2 text-ink">What clients say</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <figure key={i} className="rounded-leaf border border-paper-edge bg-paper-bright p-8">
              <Icon name="quote" className="h-6 w-6 text-gold" />
              <blockquote className="mt-4 text-body-lg text-ink">{t.quote}</blockquote>
              <figcaption className="mt-4 font-caption text-small uppercase tracking-[0.06em] text-ink-mute">
                {t.author_name}
                {t.author_role ? `, ${t.author_role}` : ''}
                {t.author_company ? ` — ${t.author_company}` : ''}
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </Section>
  )
}
