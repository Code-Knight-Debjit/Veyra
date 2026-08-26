import { Link } from 'react-router-dom'
import Container from './Container.jsx'

const YEAR = new Date().getFullYear()

const SITEMAP = [
  { to: '/services', label: 'Services' },
  { to: '/work', label: 'Our Work' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

const START = [
  { to: '/book-call', label: 'Book a call' },
  { to: '/contact', label: 'Send a message' },
]

export default function Footer() {
  return (
    <footer data-surface="cloth" className="border-t-4 border-gold bg-cloth-deep text-paper-bright">
      <Container width="wide" className="py-12 md:py-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <Link to="/" viewTransition className="font-display text-h3 text-gold-pale">
              VEYRA
            </Link>
            <p className="mt-3 max-w-sm text-body text-paper-bright/75">
              Your business, thriving online.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <FooterCol title="Sitemap" links={SITEMAP} />
            <FooterCol title="Start" links={START} />
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-paper-bright/15 pt-6 font-caption text-caption uppercase tracking-[0.06em] text-paper-bright/60 sm:flex-row sm:items-center sm:justify-between">
          <span>© {YEAR} VEYRA. All rights reserved.</span>
          <span>veyra.works</span>
        </div>
      </Container>
    </footer>
  )
}

function FooterCol({ title, links }) {
  return (
    <div>
      <h4 className="font-caption text-caption uppercase tracking-[0.08em] text-gold-pale">
        {title}
      </h4>
      <ul className="mt-3 flex flex-col gap-2">
        {links.map((link) => (
          <li key={link.to}>
            <Link
              to={link.to}
              viewTransition
              className="text-body text-paper-bright/80 hover:text-gold-pale"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
