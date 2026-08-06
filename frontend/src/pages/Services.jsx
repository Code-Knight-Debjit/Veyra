import { useRef } from 'react'
import HTMLFlipBook from 'react-pageflip'
import Seo from '../lib/seo.jsx'
import Section from '../components/ui/Section.jsx'
import Container from '../components/ui/Container.jsx'
import Button from '../components/ui/Button.jsx'
import Tag from '../components/ui/Tag.jsx'
import Icon from '../components/ui/Icon.jsx'
import BookPage from '../components/ui/BookPage.jsx'
import PageBanner from '../components/ui/PageBanner.jsx'
import { ALL_SERVICES } from '../data/services.js'

export default function Services() {
  const book = useRef(null)

  return (
    <>
      <Seo
        title="Services"
        description="Web development, marketing, branding, and AI-powered business software — everything VEYRA builds, in one place."
        path="/services"
      />

      <PageBanner image="/plates/services.jpg">
        <Container>
          <h1 className="font-display text-display text-gold-pale">Everything, handled.</h1>
          <p className="mt-stack-sm max-w-[38rem] text-body-lg text-paper-bright/85">
            Fourteen services, four areas, one team. No separate vendors to manage — just tell us
            what you need.
          </p>
        </Container>
      </PageBanner>

      {/* ---- The services ledger, as an actual book you turn pages of ---- */}
      <Section tone="leaf">
        <Container className="flex flex-col items-center">
          <HTMLFlipBook
            ref={book}
            width={380}
            height={520}
            size="stretch"
            minWidth={280}
            maxWidth={480}
            minHeight={384}
            maxHeight={657}
            showCover
            maxShadowOpacity={0.4}
            className="shadow-lift"
          >
            <BookPage tone="cloth">
              <div className="flex h-full flex-col items-center justify-center text-center">
                <p className="font-caption text-caption uppercase tracking-[0.2em] text-gold">
                  VEYRA
                </p>
                <h2 className="mt-4 font-display text-h2 text-gold-pale">Services</h2>
                <p className="mt-4 text-body text-paper-bright/80">Fourteen entries, one book.</p>
              </div>
            </BookPage>

            {ALL_SERVICES.map((service, i) => (
              <BookPage key={service.title}>
                <div className="flex-1">
                  <h3 className="font-display text-h4 text-ink">{service.title}</h3>
                  <p className="mt-3 text-body text-ink-soft">{service.description}</p>
                  <div className="mt-4">
                    <Tag>{service.category}</Tag>
                  </div>
                </div>
                <p className="tabular text-right font-caption text-caption text-ink-mute">
                  {String(i + 1).padStart(2, '0')}
                </p>
              </BookPage>
            ))}

            <BookPage tone="cloth">
              <div className="flex h-full flex-col items-center justify-center text-center">
                <h2 className="font-display text-h3 text-gold-pale">That's everything.</h2>
                <p className="mt-3 text-body text-paper-bright/80">
                  Not sure where to start? Turn to the next page.
                </p>
              </div>
            </BookPage>
          </HTMLFlipBook>

          <div className="mt-stack flex items-center gap-6">
            <button
              type="button"
              aria-label="Previous page"
              onClick={() => book.current?.pageFlip().flipPrev()}
              className="text-ink-soft transition-colors hover:text-inkblue"
            >
              <Icon name="arrowRight" className="h-6 w-6 rotate-180" />
            </button>
            <p className="font-caption text-small uppercase tracking-[0.06em] text-ink-mute">
              Turn the pages, or swipe
            </p>
            <button
              type="button"
              aria-label="Next page"
              onClick={() => book.current?.pageFlip().flipNext()}
              className="text-ink-soft transition-colors hover:text-inkblue"
            >
              <Icon name="arrowRight" className="h-6 w-6" />
            </button>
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
