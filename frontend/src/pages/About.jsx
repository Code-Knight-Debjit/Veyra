import Seo from '../lib/seo.jsx'
import Section from '../components/ui/Section.jsx'
import Container from '../components/ui/Container.jsx'
import Button from '../components/ui/Button.jsx'
import Plate from '../components/ui/Plate.jsx'
import Icon from '../components/ui/Icon.jsx'
import Ledger from '../components/ui/Ledger.jsx'
import LedgerEntry from '../components/ui/LedgerEntry.jsx'
import PageBanner from '../components/ui/PageBanner.jsx'

const HOW_WE_WORK = [
  {
    title: 'Plain language, always',
    description:
      "We'll never bury you in jargon. If something needs explaining, we explain it in plain terms.",
  },
  {
    title: 'One team, start to finish',
    description:
      "Website, marketing, branding, or the software behind the scenes — it's all handled by the same team, so nothing falls through the cracks.",
  },
  {
    title: 'Built around outcomes',
    description:
      'We measure success the way you do: more customers, more bookings, more time back in your day.',
  },
  {
    title: "Honest about what's real",
    description:
      "We don't invent case studies or client stories. What we show you is what we've actually done.",
  },
]

export default function About() {
  return (
    <>
      <Seo
        title="About"
        description="VEYRA is the one team that handles a business's whole online presence — website, marketing, branding, and software — instead of a different vendor for each piece."
        path="/about"
      />

      <PageBanner image="/plates/about-banner.jpg">
        <Container>
          <h1 className="max-w-[32rem] font-display text-display text-gold-pale">
            One team, handling all of it.
          </h1>
        </Container>
      </PageBanner>

      <Section tone="leaf">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <Plate src="/plates/about.jpg" alt="" />
            <div>
              <h2 className="font-display text-h2 text-ink">Why VEYRA exists</h2>
              <p className="mt-stack-sm text-body-lg text-ink-soft">
                Most businesses end up juggling a separate web developer, ad manager, and
                freelancer for every piece of their online presence — each with their own
                timeline, invoice, and vocabulary you're expected to keep up with.
              </p>
              <p className="mt-4 text-body-lg text-ink-soft">
                VEYRA is the one team that handles all of it: the website, the marketing that
                brings people to it, the brand it wears, and the internal software and AI tooling
                that saves you hours. One relationship, one point of contact, everything moving
                together.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <h2 className="font-display text-h2 text-ink">How we work</h2>
          <div className="mt-stack">
            <Ledger>
              {HOW_WE_WORK.map((item) => (
                <LedgerEntry
                  key={item.title}
                  folio={<Icon name="check" className="h-4 w-4 text-inkblue" />}
                  title={item.title}
                  description={item.description}
                />
              ))}
            </Ledger>
          </div>
        </Container>
      </Section>

      <Section tone="marbled">
        <Container width="wide">
          <div className="max-w-[42rem] border-t-2 border-gold pt-stack">
            <h2 className="font-display text-display text-gold-pale">
              Let's talk about your business.
            </h2>
            <p className="mt-stack-sm text-body-lg text-paper-bright/85">
              A free discovery call is the easiest way to find out where to start.
            </p>
            <div className="mt-stack flex">
              <Button to="/book-call">Book a call</Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  )
}
