import { useEffect } from 'react'
import Cal, { getCalApi } from '@calcom/embed-react'
import Seo from '../lib/seo.jsx'
import Section from '../components/ui/Section.jsx'
import Container from '../components/ui/Container.jsx'
import PageBanner from '../components/ui/PageBanner.jsx'

const CAL_LINK = 'code-knight-debjit/project-discovery-call'

export default function BookCall() {
  useEffect(() => {
    ;(async () => {
      const cal = await getCalApi()
      cal('ui', {
        theme: 'light',
        styles: { branding: { brandColor: '#c9a227' } },
        hideEventTypeDetails: false,
        layout: 'month_view',
      })
    })()
  }, [])

  return (
    <>
      <Seo
        title="Book a call"
        description="Book a free discovery call with VEYRA to talk through what your business needs online."
        path="/book-call"
      />

      <PageBanner image="/plates/bookcall-banner.jpg" spacing="sm">
        <Container width="wide">
          <h1 className="max-w-[32rem] font-display text-h1 text-gold-pale">
            Let's find the right starting point.
          </h1>
          <p className="mt-stack-sm max-w-[36rem] text-body-lg text-paper-bright/85">
            Pick a time that works for you. Thirty minutes, no obligation.
          </p>
        </Container>
      </PageBanner>

      <Section spacing="sm" tone="leaf">
        <Container width="wide">
          <div className="min-h-[70vh] overflow-hidden rounded-leaf border border-paper-edge bg-paper-bright">
            <Cal
              calLink={CAL_LINK}
              style={{ width: '100%', height: '100%', minHeight: '70vh' }}
              config={{ layout: 'month_view' }}
            />
          </div>
        </Container>
      </Section>
    </>
  )
}
