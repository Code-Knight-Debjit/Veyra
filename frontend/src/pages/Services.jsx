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
import { BLUEPRINTS } from '../data/blueprints.js'
import { playPageFlipSound } from '../lib/pageFlipSound.js'

function BookNav({ book }) {
  return (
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
  )
}

export default function Services() {
  const blueprintBook = useRef(null)
  const servicesBook = useRef(null)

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
            Fourteen services, four ready-made bundles, one team. No separate vendors to manage —
            just tell us what you need.
          </p>
        </Container>
      </PageBanner>

      {/* ---- Book one: the ready-made blueprints ---- */}
      <Section tone="leaf">
        <Container className="flex flex-col items-center">
          <div className="max-w-[38rem] text-center">
            <Tag>Start here</Tag>
            <h2 className="mt-3 font-display text-h2 text-ink">Pick a blueprint.</h2>
            <p className="mt-2 text-body-lg text-ink-soft">
              Four ready-made combinations of our services, bundled at a lower price than
              booking them one by one.
            </p>
          </div>

          <HTMLFlipBook
            ref={blueprintBook}
            width={380}
            height={520}
            size="stretch"
            minWidth={280}
            maxWidth={480}
            minHeight={384}
            maxHeight={657}
            showCover
            maxShadowOpacity={0.4}
            className="mt-stack shadow-lift"
            onFlip={playPageFlipSound}
          >
            <BookPage tone="cloth">
              <div className="flex h-full flex-col items-center justify-center text-center">
                <p className="font-caption text-caption uppercase tracking-[0.2em] text-gold">
                  VEYRA
                </p>
                <h2 className="mt-4 font-display text-h2 text-gold-pale">Blueprints</h2>
                <p className="mt-4 text-body text-paper-bright/80">
                  Four ready-made bundles, one book.
                </p>
              </div>
            </BookPage>

            {BLUEPRINTS.map((blueprint, i) => (
              <BookPage key={blueprint.title}>
                <div className="flex-1 overflow-y-auto overscroll-contain">
                  <Tag>Blueprint</Tag>
                  <h3 className="mt-1.5 font-display text-h4 text-ink sm:mt-3">{blueprint.title}</h3>
                  <p className="mt-1 text-caption text-ink-soft sm:mt-2 sm:text-small">
                    {blueprint.audience}
                  </p>

                  <div className="mt-1.5 border-t border-paper-edge pt-1.5 sm:mt-4 sm:pt-4">
                    <p className="font-caption text-caption uppercase tracking-[0.08em] text-ink-mute">
                      One-time setup
                    </p>
                    <ul className="mt-0.5 space-y-0.5 sm:mt-2 sm:space-y-1.5">
                      {blueprint.setup.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-1.5 text-caption text-ink-soft sm:gap-2 sm:text-small"
                        >
                          <Icon name="check" className="mt-0.5 h-3 w-3 shrink-0 text-inkblue sm:h-3.5 sm:w-3.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="tabular mt-0.5 text-caption text-ink-mute sm:mt-2 sm:text-small">
                      <span className="line-through">{blueprint.setup.listPrice}</span>{' '}
                      <span className="font-semibold text-inkblue">
                        Blueprint price: {blueprint.setup.price}
                      </span>
                    </p>
                  </div>

                  <div className="mt-1.5 border-t border-paper-edge pt-1.5 sm:mt-4 sm:pt-4">
                    <p className="font-caption text-caption uppercase tracking-[0.08em] text-ink-mute">
                      Monthly
                    </p>
                    <ul className="mt-0.5 space-y-0.5 sm:mt-2 sm:space-y-1.5">
                      {blueprint.monthly.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-1.5 text-caption text-ink-soft sm:gap-2 sm:text-small"
                        >
                          <Icon name="check" className="mt-0.5 h-3 w-3 shrink-0 text-inkblue sm:h-3.5 sm:w-3.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="tabular mt-0.5 text-caption text-ink-mute sm:mt-2 sm:text-small">
                      <span className="line-through">{blueprint.monthly.listPrice}</span>{' '}
                      <span className="font-semibold text-inkblue">
                        Blueprint price: {blueprint.monthly.price}
                      </span>
                      {blueprint.monthly.note ? ` (${blueprint.monthly.note})` : ''}
                    </p>
                  </div>
                </div>
                <p className="tabular text-right font-caption text-caption text-ink-mute">
                  {String(i + 1).padStart(2, '0')}
                </p>
              </BookPage>
            ))}

            <BookPage tone="cloth">
              <div className="flex h-full flex-col items-center justify-center text-center">
                <h2 className="font-display text-h3 text-gold-pale">That's the bundles.</h2>
                <p className="mt-3 text-body text-paper-bright/80">
                  Prefer to build your own? The full service list is below.
                </p>
              </div>
            </BookPage>
          </HTMLFlipBook>

          <BookNav book={blueprintBook} />
        </Container>
      </Section>

      {/* ---- Book two: the full service list ---- */}
      <Section tone="leaf">
        <Container className="flex flex-col items-center">
          <div className="max-w-[38rem] text-center">
            <Tag>Or à la carte</Tag>
            <h2 className="mt-3 font-display text-h2 text-ink">Browse every service.</h2>
            <p className="mt-2 text-body-lg text-ink-soft">
              Fourteen entries, booked one at a time or mixed and matched however your business
              needs.
            </p>
          </div>

          <HTMLFlipBook
            ref={servicesBook}
            width={380}
            height={520}
            size="stretch"
            minWidth={280}
            maxWidth={480}
            minHeight={384}
            maxHeight={657}
            showCover
            maxShadowOpacity={0.4}
            className="mt-stack shadow-lift"
            onFlip={playPageFlipSound}
          >
            <BookPage tone="cloth">
              <div className="flex h-full flex-col items-center justify-center text-center">
                <p className="font-caption text-caption uppercase tracking-[0.2em] text-gold">
                  VEYRA
                </p>
                <h2 className="mt-4 font-display text-h2 text-gold-pale">Services</h2>
                <p className="mt-4 text-body text-paper-bright/80">
                  Fourteen entries, one book.
                </p>
              </div>
            </BookPage>

            {ALL_SERVICES.map((service, i) => (
              <BookPage key={service.title}>
                <div className="flex-1 overflow-y-auto overscroll-contain">
                  <Tag>{service.category}</Tag>
                  <h3 className="mt-2 font-display text-h4 text-ink sm:mt-3">{service.title}</h3>
                  <p className="mt-1.5 text-caption text-ink-soft sm:mt-2.5 sm:text-body">
                    {service.description}
                  </p>
                  <p className="tabular mt-2 inline-block border border-inkblue/30 px-2 py-0.5 font-caption text-caption uppercase tracking-[0.04em] text-inkblue sm:mt-4 sm:px-2.5 sm:py-1 sm:text-small">
                    {service.price}
                  </p>
                  <ul className="mt-2.5 space-y-1 border-t border-paper-edge pt-2.5 sm:mt-5 sm:space-y-2.5 sm:pt-5">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-1.5 text-caption text-ink-soft sm:gap-2.5 sm:text-small"
                      >
                        <Icon name="check" className="mt-0.5 h-3 w-3 shrink-0 text-inkblue sm:h-4 sm:w-4" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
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

          <BookNav book={servicesBook} />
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
