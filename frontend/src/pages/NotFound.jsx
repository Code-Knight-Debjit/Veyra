import Seo from '../lib/seo.jsx'
import Section from '../components/ui/Section.jsx'
import Container from '../components/ui/Container.jsx'
import Button from '../components/ui/Button.jsx'

export default function NotFound() {
  return (
    <Section spacing="lg">
      <Seo title="Page not found" description="This page doesn't exist." noindex />
      <Container width="narrow" className="text-center">
        <h1 className="font-display text-h1 text-ink">This page isn't in the ledger.</h1>
        <p className="mt-stack-sm text-body-lg text-ink-soft">
          The page you're looking for doesn't exist, or has moved.
        </p>
        <div className="mt-stack flex justify-center">
          <Button to="/">Back to home</Button>
        </div>
        <p className="tabular mt-stack-sm font-caption text-caption text-ink-mute">Folio 404</p>
      </Container>
    </Section>
  )
}
