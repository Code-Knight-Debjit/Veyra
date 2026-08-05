# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: non-technical small and medium business owners. They do not know what SEO,
a CMS, or a deployment pipeline is — they know they need "a website" or "more
customers online." They are typically evaluating VEYRA while already busy running
the business itself, and they arrive having either been referred or having found
VEYRA while searching for one specific thing (a website, ads, a booking system).

Their job: work out, quickly and without embarrassment, whether VEYRA can take the
whole online-presence problem off their plate — and how to start a conversation.

Industries served: Healthcare, Education, Restaurants & Cafés, Real Estate, Retail &
E-commerce, Construction, Hotels & Hospitality, Professional Services, Startups,
Small & Medium Businesses.

## Product Purpose

VEYRA is a full-service digital agency. It builds and runs the online presence of a
business: the website, the marketing that drives people to it, the brand it wears,
and the internal software and AI tooling that saves the owner hours.

Mission: to empower businesses with innovative digital solutions that create lasting
value and sustainable growth.

Success for the site: a non-technical owner understands what VEYRA does, believes it
can handle all of it, and books a call.

## Positioning

Most VEYRA clients would otherwise juggle a separate web developer, ad manager, and
freelancer for every piece of their online presence. VEYRA is the one team that
handles all of it.

This is the claim a neighboring agency cannot truthfully copy at this size: not
"we do web design," but the elimination of vendor-juggling for an owner who has no
technical vocabulary to manage vendors with.

## Operating Context

The site is the evaluation surface. Visitors reach it from search or referral, often
on a phone, often mid-workday, and often looking for one service before discovering
the rest. The conversion ritual is a booked discovery call (Cal.com), with a contact
form as the lower-commitment alternative.

## Capabilities and Constraints

Services, grouped in four categories (never presented as one flat list):

- **Web & Digital Presence** — Custom Business Website Development, E-commerce
  Website Development, UI/UX Design, Website Maintenance & Support
- **Marketing & Growth** — SEO, SMO, Social Media Marketing, Meta (Facebook &
  Instagram) Ads, Google Ads Campaign Management, Lead Generation
- **Creative & Branding** — Content Creation, Branding & Creative Design
- **Software & Automation** — Internal Systems & Business Software Development
  (custom internal tools, admin dashboards, booking/inventory systems, workflow
  automation), AI-Powered Business Solutions

Technical: React 19 + Vite + React Router 7 frontend, Tailwind CSS v4 (CSS-first
`@theme` tokens, no `tailwind.config.js`), Django REST Framework backend serving
projects and testimonials. Cal.com embed for booking.

Terminology constraint: the two technical-sounding services must always be described
by outcome ("a booking system that saves you hours every week"), never by the
technology behind them.

## Brand Commitments

- Name: **VEYRA**.
- Tagline: "Your business, thriving online."
- Homepage hero subhead: "From websites that bring in customers, to social media
  that keeps you visible, to AI tools that save you hours — we build everything your
  business needs to thrive online."
- Voice: warm, competent, plain-spoken. Reads like a capable person explaining what
  they'll do for you, not a tech company showing off a stack. Never intimidating,
  jargon-heavy, or corporate-cold.
  - Say: "We'll build you a website that actually brings in customers."
  - Avoid: "Leverage our omnichannel digital transformation solutions."
- Why Choose VEYRA: custom solutions tailored to the business; modern, responsive,
  high-performance sites; transparent communication and timely delivery; focus on
  measurable business growth; long-term support and optimization.

No visual commitment is binding. The prior Sage & Clay palette and Fraunces/Inter
pairing were confirmed by the user as **fully replaceable** (2026-08-05).

## Evidence on Hand

**None yet.** VEYRA has no real client names, testimonials, case studies, metrics, or
past-project references available at this time (confirmed 2026-08-05).

Future work must not fabricate any of these. Anything requiring proof ships as a
clearly-labeled placeholder or "coming soon" state. The existing `Testimonials`
component correctly renders nothing when the API returns an empty list — that
pattern is the standard to follow.

Real assets that do exist: favicon, apple-touch-icon, and og-image under
`frontend/public/`.

## Product Principles

1. **Plain language is a product requirement, not a style preference.** If a visitor
   needs to already know the term, the copy has failed.
2. **Sell the outcome, never the mechanism.** Especially for internal software and
   AI, where the technology is the least persuasive part of the offer.
3. **One team, not a menu.** Every surface should reinforce that VEYRA absorbs the
   whole problem, rather than reading as a list of purchasable line items.
4. **Never fabricate proof.** Absent evidence is shown as absent, in a labeled
   placeholder state.
5. **Room to breathe.** Generous space is a deliberate carrier of the premium,
   unhurried, trustworthy feeling — not leftover margin.

## Accessibility & Inclusion

No formal standard was established by the user. Baseline commitment: text contrast
meeting WCAG AA, visible focus states on every interactive element, semantic
landmarks, and full keyboard operability — the current codebase already tracks
contrast per token, and that discipline carries forward.
