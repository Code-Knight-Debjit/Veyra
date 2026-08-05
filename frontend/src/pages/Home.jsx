import Seo from '../lib/seo.jsx'
import Section from '../components/ui/Section.jsx'
import Container from '../components/ui/Container.jsx'
import Button from '../components/ui/Button.jsx'
import Plate from '../components/ui/Plate.jsx'
import Icon from '../components/ui/Icon.jsx'
import Ledger from '../components/ui/Ledger.jsx'
import LedgerEntry from '../components/ui/LedgerEntry.jsx'
import Testimonials from '../components/Testimonials.jsx'
import { SERVICE_CATEGORIES } from '../data/services.js'
import { WHY_VEYRA } from '../data/whyVeyra.js'
import { INDUSTRIES } from '../data/industries.js'

export default function Home() {
  return (
    <>
      <Seo
        title="Full-service digital agency"
        description="VEYRA is a full-service digital agency: websites, marketing, branding, and AI-powered business tools, handled by one team."
        path="/"
      />

      {/* ---- Hero — FIRST VIEWPORT contract ------------------------- */}
      <Section spacing="lg" ruled>
        <Container width="wide">
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div className="hero-reveal">
              <h1 className="font-display text-display text-ink">
                Your business, thriving online.
              </h1>
              <p className="mt-stack-sm max-w-[36rem] text-body-lg text-ink-soft">
                From websites that bring in customers, to social media that keeps you visible, to
                AI tools that save you hours — we build everything your business needs to thrive
                online.
              </p>
              <div className="mt-stack flex flex-wrap items-center gap-x-8 gap-y-4">
                <div className="flex flex-wrap gap-4">
                  <Button to="/book-call" className="hero-stamp">
                    Book a call
                  </Button>
                  <Button variant="secondary" to="/services">
                    See our services
                  </Button>
                </div>
                <p className="tabular font-caption text-caption text-ink-mute">Folio 01</p>
              </div>
            </div>

            <div className="hero-reveal-delay hidden lg:block">
              <Plate src="/plates/home-hero.jpg" alt="" caption="A business, kept running." />
            </div>
          </div>
        </Container>
      </Section>

      {/* ---- Services overview ------------------------------------- */}
      <Section tone="leaf">
        <Container>
          <h2 className="font-display text-h2 text-ink">One team, everything handled.</h2>
          <p className="mt-stack-sm max-w-[38rem] text-body-lg text-ink-soft">
            No juggling a separate web developer, ad manager, and freelancer. Four areas, one
            team.
          </p>

          <div className="mt-stack grid gap-x-8 gap-y-10 sm:grid-cols-2">
            {SERVICE_CATEGORIES.map((cat) => (
              <div key={cat.category}>
                <div className="thumb-cut inline-block bg-buff px-4 py-1.5 font-caption text-small uppercase tracking-[0.06em] text-cloth-deep shadow-block">
                  {cat.category}
                </div>
                <ul className="mt-4 flex flex-col gap-2">
                  {cat.services.map((service) => (
                    <li key={service.title} className="text-body text-ink-soft">
                      {service.title}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-stack">
            <Button variant="quiet" to="/services">
              See every service
            </Button>
          </div>
        </Container>
      </Section>

      {/* ---- Why VEYRA ------------------------------------------------ */}
      <Section>
        <Container width="content">
          <h2 className="font-display text-h2 text-ink">Why businesses choose VEYRA</h2>
          <div className="mt-stack">
            <Ledger>
              {WHY_VEYRA.map((item) => (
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

      {/* ---- Industries ------------------------------------------------ */}
      <Section tone="leaf">
        <Container>
          <h2 className="font-display text-h2 text-ink">Industries we work with</h2>
          <ul className="mt-stack flex flex-wrap gap-x-1 gap-y-3">
            {INDUSTRIES.map((industry) => (
              <li
                key={industry}
                className="thumb-cut bg-buff px-4 py-2 font-caption text-small uppercase tracking-[0.06em] text-cloth-deep shadow-block"
              >
                {industry}
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Testimonials />

      {/* ---- Closing CTA — the one marbled moment on this page --------- */}
      <Section tone="marbled">
        <Container width="wide">
          <div className="max-w-[42rem] border-t-2 border-gold pt-stack">
            <h2 className="font-display text-display text-gold-pale">
              Ready to see what VEYRA can do for your business?
            </h2>
            <p className="mt-stack-sm text-body-lg text-paper-bright/85">
              Book a free discovery call, or send a message and we'll get back to you.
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
