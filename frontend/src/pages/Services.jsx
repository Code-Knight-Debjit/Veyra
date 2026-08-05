import Seo from '../lib/seo.jsx'
import Section from '../components/ui/Section.jsx'
import Container from '../components/ui/Container.jsx'
import Button from '../components/ui/Button.jsx'
import Plate from '../components/ui/Plate.jsx'
import Ledger from '../components/ui/Ledger.jsx'
import LedgerEntry from '../components/ui/LedgerEntry.jsx'
import LedgerHeading from '../components/ui/LedgerHeading.jsx'
import { SERVICE_CATEGORIES } from '../data/services.js'

export default function Services() {
  let folio = 0

  return (
    <>
      <Seo
        title="Services"
        description="Web development, marketing, branding, and AI-powered business software — everything VEYRA builds, in one place."
        path="/services"
      />

      <Section spacing="lg">
        <Container>
          <h1 className="font-display text-display text-ink">Everything, handled.</h1>
          <p className="mt-stack-sm max-w-[38rem] text-body-lg text-ink-soft">
            Fourteen services, four areas, one team. No separate vendors to manage — just tell us
            what you need.
          </p>
        </Container>
      </Section>

      <Section tone="leaf">
        <Container width="content">
          <div className="grid gap-12 lg:grid-cols-[1fr_18rem]">
            <Ledger>
              {SERVICE_CATEGORIES.map((cat) => (
                <div key={cat.category}>
                  <LedgerHeading>{cat.category}</LedgerHeading>
                  {cat.services.map((service) => {
                    folio += 1
                    return (
                      <LedgerEntry
                        key={service.title}
                        folio={String(folio).padStart(2, '0')}
                        title={service.title}
                        description={service.description}
                      />
                    )
                  })}
                </div>
              ))}
            </Ledger>

            <div className="hidden lg:block">
              <div className="sticky top-8">
                <Plate src="/plates/services.jpg" alt="" />
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="marbled">
        <Container width="wide">
          <div className="max-w-[42rem] border-t-2 border-gold pt-stack">
            <h2 className="font-display text-display text-gold-pale">
              Not sure which service you need?
            </h2>
            <p className="mt-stack-sm text-body-lg text-paper-bright/85">
              That's fine — most owners aren't. Tell us what's going on with your business and
              we'll figure out the right starting point together.
            </p>
            <div className="mt-stack flex flex-wrap gap-4">
              <Button to="/book-call">Book a call</Button>
              <Button variant="onCloth" to="/contact">
                Send a message
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  )
}
