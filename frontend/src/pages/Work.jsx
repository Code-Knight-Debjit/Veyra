import { useEffect, useState } from 'react'
import Seo from '../lib/seo.jsx'
import Section from '../components/ui/Section.jsx'
import Container from '../components/ui/Container.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import Button from '../components/ui/Button.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import PageBanner from '../components/ui/PageBanner.jsx'
import { getProjects } from '../lib/api.js'

export default function Work() {
  const [projects, setProjects] = useState([])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    let active = true
    getProjects()
      .then((data) => {
        if (active) setProjects(data)
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoaded(true)
      })
    return () => {
      active = false
    }
  }, [])

  return (
    <>
      <Seo
        title="Work"
        description="A look at what VEYRA has built for clients."
        path="/work"
      />

      <PageBanner image="/plates/work-banner.jpg">
        <Container>
          <h1 className="font-display text-display text-gold-pale">What we've built.</h1>
        </Container>
      </PageBanner>

      <Section tone="leaf">
        <Container>
          {projects.length > 0 ? (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          ) : (
            loaded && (
              <EmptyState
                title="Coming soon"
                description="VEYRA is just getting started — real client work will show up here as projects launch."
                action={<Button to="/book-call">Be one of the first</Button>}
              />
            )
          )}
        </Container>
      </Section>
    </>
  )
}
