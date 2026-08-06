import Seo from '../lib/seo.jsx'
import Section from '../components/ui/Section.jsx'
import Container from '../components/ui/Container.jsx'
import Button from '../components/ui/Button.jsx'
import Plate from '../components/ui/Plate.jsx'
import PageBanner from '../components/ui/PageBanner.jsx'
import ContactForm from '../components/ContactForm.jsx'

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact"
        description="Tell VEYRA what your business needs — a website, marketing, branding, or software — and we'll get back to you."
        path="/contact"
      />

      <PageBanner image="/plates/contact-banner.jpg">
        <Container>
          <h1 className="max-w-[32rem] font-display text-display text-gold-pale">
            Tell us what's going on.
          </h1>
          <p className="mt-stack-sm max-w-[36rem] text-body-lg text-paper-bright/85">
            A few sentences about your business and what you need is plenty to start.
          </p>
        </Container>
      </PageBanner>

      <Section tone="leaf">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <ContactForm />
            <div className="hidden lg:block">
              <Plate src="/plates/contact.jpg" alt="" />
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="marbled">
        <Container width="wide">
          <div className="max-w-[42rem] border-t-2 border-gold pt-stack">
            <h2 className="font-display text-display text-gold-pale">
              Prefer to talk it through?
            </h2>
            <p className="mt-stack-sm text-body-lg text-paper-bright/85">
              Book a free discovery call and we'll walk through it together.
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
