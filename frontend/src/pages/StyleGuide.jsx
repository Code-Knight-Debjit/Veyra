import { useState } from 'react'
import Seo from '../lib/seo.jsx'
import Section from '../components/ui/Section.jsx'
import Container from '../components/ui/Container.jsx'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import Ledger from '../components/ui/Ledger.jsx'
import LedgerEntry from '../components/ui/LedgerEntry.jsx'
import LedgerHeading from '../components/ui/LedgerHeading.jsx'
import Tag from '../components/ui/Tag.jsx'
import Field from '../components/ui/Field.jsx'
import TextInput from '../components/ui/TextInput.jsx'
import TextArea from '../components/ui/TextArea.jsx'
import Select from '../components/ui/Select.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import Icon from '../components/ui/Icon.jsx'

const COLORS = [
  { token: 'paper', role: 'Page ground' },
  { token: 'paper-bright', role: 'Raised leaf, inputs, cards' },
  { token: 'paper-edge', role: 'Hairline keylines' },
  { token: 'ink', role: 'Headings, body' },
  { token: 'ink-soft', role: 'Body on sheet' },
  { token: 'ink-mute', role: 'Captions, folio figures' },
  { token: 'inkblue', role: 'Rules, links, focus' },
  { token: 'inkblue-soft', role: 'Link hover' },
  { token: 'rule', role: 'Feint ruling — decorative only' },
  { token: 'rule-red', role: 'Rules only — never text' },
  { token: 'red-ink', role: 'Errors, red labels' },
  { token: 'cloth', role: 'Bookcloth binding' },
  { token: 'cloth-deep', role: 'Pressed cloth, marbled base' },
  { token: 'gold', role: 'Blocking' },
  { token: 'gold-pale', role: 'Text/focus ring on cloth' },
  { token: 'buff', role: 'Tab divider stock' },
]

const ICONS = [
  'menu',
  'close',
  'arrowRight',
  'arrowUpRight',
  'chevronDown',
  'check',
  'mail',
  'phone',
  'mapPin',
  'calendar',
  'quote',
  'fileText',
]

export default function StyleGuide() {
  const [selectValue, setSelectValue] = useState('')

  return (
    <>
      <Section spacing="lg">
        <Seo title="Style guide" description="VEYRA design system reference." noindex />
        <Container>
          <h1 className="font-display text-display text-ink">The day-book, rendered.</h1>
          <p className="mt-stack-sm max-w-[42rem] text-body-lg text-ink-soft">
            Every token and component in this system, in one place, so a change here is a
            change everywhere. Source of truth: <code>frontend/src/index.css</code> and{' '}
            <code>frontend/src/components/ui</code>. Full record: <code>DESIGN.md</code>.
          </p>
          <p className="tabular mt-stack-sm font-caption text-caption text-ink-mute">
            Seed 73c9ffe5
          </p>
        </Container>
      </Section>

      {/* ---- Colour ------------------------------------------------- */}
      <Section tone="leaf">
        <Container>
          <h2 className="font-display text-h2 text-ink">Colour</h2>
          <p className="mt-2 text-body text-ink-soft">
            Committed strategy — saturated fields own whole regions, never scattered accents.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3 lg:grid-cols-4">
            {COLORS.map((c) => (
              <div key={c.token}>
                <div
                  className="h-16 w-full rounded-leaf border border-paper-edge"
                  style={{ background: `var(--color-${c.token})` }}
                />
                <p className="tabular mt-2 font-caption text-small text-ink">{c.token}</p>
                <p className="text-caption text-ink-mute">{c.role}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* ---- Lettering ------------------------------------------------ */}
      <Section>
        <Container>
          <h2 className="font-display text-h2 text-ink">Lettering</h2>
          <div className="mt-10 flex flex-col gap-8">
            <p className="font-display text-display text-ink">Display — Zilla Slab</p>
            <p className="font-display text-h1 text-ink">Heading one</p>
            <p className="font-display text-h2 text-ink">Heading two</p>
            <p className="font-display text-h3 text-ink">Heading three</p>
            <p className="font-display text-h4 text-ink">Heading four</p>
            <p className="text-body-lg text-ink">
              Body large — Archivo Variable. The hand that writes the entries.
            </p>
            <p className="text-body text-ink">
              Body — the ledger's running text sits here, plain and legible at length.
            </p>
            <p className="text-small text-ink-soft">Small — supporting text and metadata.</p>
            <p className="font-caption text-caption uppercase tracking-[0.08em] text-ink-mute">
              Caption — Archivo Narrow, tracked uppercase. The only place this appears.
            </p>
            <p className="tabular text-body-lg text-ink">Tabular figures: 01 12 88 2026</p>
          </div>
        </Container>
      </Section>

      {/* ---- Buttons ---------------------------------------------------- */}
      <Section tone="leaf">
        <Container>
          <h2 className="font-display text-h2 text-ink">Buttons</h2>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="quiet">Quiet</Button>
          </div>
        </Container>
      </Section>

      <Section tone="cloth">
        <Container>
          <h3 className="font-caption text-small uppercase tracking-[0.08em] text-gold-pale">
            onCloth variant, for use on cloth and marbled tones
          </h3>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Button variant="onCloth">On cloth</Button>
          </div>
        </Container>
      </Section>

      {/* ---- Cards ---------------------------------------------------- */}
      <Section>
        <Container>
          <h2 className="font-display text-h2 text-ink">Cards</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <Card>
              <h3 className="font-display text-h4 text-ink">Static card</h3>
              <p className="mt-2 text-body text-ink-soft">
                A leaf tipped into the book. No hover state.
              </p>
            </Card>
            <Card openable>
              <h3 className="font-display text-h4 text-ink">Openable card</h3>
              <p className="mt-2 text-body text-ink-soft">
                Lifts on hover and blocks a gold rule across its head.
              </p>
            </Card>
          </div>
        </Container>
      </Section>

      {/* ---- Ledger ----------------------------------------------------- */}
      <Section tone="leaf">
        <Container>
          <h2 className="font-display text-h2 text-ink">Ledger</h2>
          <p className="mt-2 text-body text-ink-soft">
            The structural alternative to a card grid — ruled rows against a red double column
            rule, each with a folio number.
          </p>
          <div className="mt-8">
            <Ledger>
              <LedgerHeading>Web &amp; Digital Presence</LedgerHeading>
              <LedgerEntry
                folio="01"
                title="Custom Business Website Development"
                description="A site built around how customers actually find and choose you."
                tags={['Web']}
              />
              <LedgerEntry
                folio="02"
                title="E-commerce Website Development"
                description="A store that makes it easy to browse, trust, and buy."
                tags={['Web', 'Commerce']}
              />
            </Ledger>
          </div>
        </Container>
      </Section>

      {/* ---- Form fields -------------------------------------------------- */}
      <Section>
        <Container width="narrow">
          <h2 className="font-display text-h2 text-ink">Form fields</h2>
          <p className="mt-2 text-body text-ink-soft">
            Lines you write on. Square corners — a ruled line meets the edge of the sheet, it
            doesn't curve into it.
          </p>
          <div className="mt-8 flex flex-col gap-6">
            <Field label="Name" htmlFor="sg-name">
              <TextInput id="sg-name" placeholder="Jane Rivera" />
            </Field>
            <Field label="Email" htmlFor="sg-email" error="Enter a valid email address.">
              <TextInput id="sg-email" defaultValue="not-an-email" />
            </Field>
            <Field label="Service interest" htmlFor="sg-service">
              <Select
                id="sg-service"
                value={selectValue}
                onChange={(e) => setSelectValue(e.target.value)}
              >
                <option value="">Select a service</option>
                <option value="web">Web &amp; Digital Presence</option>
                <option value="marketing">Marketing &amp; Growth</option>
              </Select>
            </Field>
            <Field label="Message" htmlFor="sg-message" hint="A sentence or two is plenty.">
              <TextArea id="sg-message" placeholder="Tell us what you need help with." />
            </Field>
          </div>
        </Container>
      </Section>

      {/* ---- Tags & Empty state -------------------------------------------- */}
      <Section tone="leaf">
        <Container>
          <h2 className="font-display text-h2 text-ink">Tags</h2>
          <div className="mt-6 flex flex-wrap gap-2">
            <Tag>Web</Tag>
            <Tag>Marketing</Tag>
            <Tag>Branding</Tag>
            <Tag>Software</Tag>
          </div>

          <h2 className="mt-14 font-display text-h2 text-ink">Empty state</h2>
          <div className="mt-6">
            <EmptyState
              title="Coming soon"
              description="This is what an absent-evidence section looks like — labelled, not invented."
            />
          </div>
        </Container>
      </Section>

      {/* ---- Icons ---------------------------------------------------- */}
      <Section>
        <Container>
          <h2 className="font-display text-h2 text-ink">Icons</h2>
          <p className="mt-2 text-body text-ink-soft">
            Authored SVG on a 24 grid, 1.75 stroke. No unicode or emoji.
          </p>
          <div className="mt-8 grid grid-cols-4 gap-6 sm:grid-cols-6 lg:grid-cols-8">
            {ICONS.map((name) => (
              <div key={name} className="flex flex-col items-center gap-2">
                <Icon name={name} className="h-6 w-6 text-ink" />
                <span className="text-caption text-ink-mute">{name}</span>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* ---- Marbled endpaper -------------------------------------------- */}
      <Section tone="marbled">
        <Container width="wide">
          <div className="max-w-[42rem] border-t-2 border-gold pt-stack">
            <h2 className="font-display text-display text-gold-pale">Marbled endpaper</h2>
            <p className="mt-stack-sm text-body-lg text-paper-bright/85">
              The one drenched moment per page, and the page's peak. Combed, never concentric,
              full-strength display type, and the gold-blocked primary button — reserved for a
              page's closing CTA.
            </p>
            <div className="mt-stack flex flex-wrap gap-4">
              <Button to="/contact">Primary, on marbled</Button>
              <Button variant="onCloth" to="/contact">
                onCloth alternative
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  )
}
