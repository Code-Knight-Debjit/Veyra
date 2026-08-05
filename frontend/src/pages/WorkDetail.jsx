import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Seo from '../lib/seo.jsx'
import Section from '../components/ui/Section.jsx'
import Container from '../components/ui/Container.jsx'
import Button from '../components/ui/Button.jsx'
import Tag from '../components/ui/Tag.jsx'
import { getProject } from '../lib/api.js'

export default function WorkDetail() {
  const { slug } = useParams()
  const [project, setProject] = useState(null)
  const [status, setStatus] = useState('loading') // loading | found | not-found

  useEffect(() => {
    let active = true
    setStatus('loading')
    getProject(slug)
      .then((data) => {
        if (active) {
          setProject(data)
          setStatus('found')
        }
      })
      .catch(() => {
        if (active) setStatus('not-found')
      })
    return () => {
      active = false
    }
  }, [slug])

  if (status === 'not-found') {
    return (
      <Section spacing="lg">
        <Container width="narrow" className="text-center">
          <h1 className="font-display text-h1 text-ink">We couldn't find that project.</h1>
          <p className="mt-4 text-body-lg text-ink-soft">
            It may have moved, or hasn't been published yet.
          </p>
          <div className="mt-8 flex justify-center">
            <Button to="/work">Back to Work</Button>
          </div>
        </Container>
      </Section>
    )
  }

  if (status === 'loading' || !project) return null

  return (
    <>
      <Seo title={project.title} description={project.summary} path={`/work/${project.slug}`} />

      <Section spacing="lg">
        <Container width="narrow">
          <h1 className="font-display text-display text-ink">{project.title}</h1>
          <p className="tabular mt-stack-sm font-caption text-caption uppercase tracking-[0.1em] text-ink-mute">
            {project.industry || 'Work'}
            {project.year ? ` — ${project.year}` : ''}
          </p>
          {project.summary && (
            <p className="mt-3 text-body-lg text-ink-soft">{project.summary}</p>
          )}
          {project.service_tags?.length > 0 && (
            <div className="mt-stack-sm flex flex-wrap gap-2">
              {project.service_tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
          )}
        </Container>
      </Section>

      {project.cover_image && (
        <Section spacing="sm" tone="leaf">
          <Container width="wide">
            <img
              src={project.cover_image}
              alt=""
              className="plate-img h-auto w-full object-cover"
            />
          </Container>
        </Section>
      )}

      {project.body && (
        <Section>
          <Container width="narrow">
            <div className="whitespace-pre-line text-body-lg text-ink-soft">{project.body}</div>
          </Container>
        </Section>
      )}

      <Section tone="marbled">
        <Container width="wide">
          <div className="max-w-[42rem] border-t-2 border-gold pt-stack">
            <h2 className="font-display text-display text-gold-pale">
              Want something like this?
            </h2>
            <div className="mt-stack flex">
              <Button to="/book-call">Book a call</Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  )
}
