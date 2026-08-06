import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import Container from './Container.jsx'
import Icon from './Icon.jsx'
import Button from './Button.jsx'

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/work', label: 'Our Work' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

function NavTab({ to, label, end }) {
  return (
    <NavLink key={to} to={to} end={end} viewTransition className="group relative flex">
      {({ isActive }) => (
        <span
          className={`relative flex items-center rounded-t-md bg-buff px-5 py-2.5 font-caption text-small uppercase tracking-[0.06em] text-cloth-deep shadow-block transition-transform duration-200 ease-out group-hover:-translate-y-1 group-focus-visible:-translate-y-1 ${
            isActive ? '-translate-y-1' : ''
          }`}
        >
          {label}
          <span
            className={`absolute inset-x-3 -bottom-0.5 h-0.75 bg-gold transition-opacity duration-200 ${
              isActive ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </span>
      )}
    </NavLink>
  )
}

const mobileTabClass = ({ isActive }) =>
  `block py-3 font-caption text-small uppercase tracking-[0.06em] ${
    isActive ? 'text-gold-pale' : 'text-paper-bright/85'
  }`

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header data-surface="marbled" className="tone-marbled">
      <Container width="wide" className="flex items-center justify-between py-4">
        <Link
          to="/"
          viewTransition
          className="font-display text-h4 tracking-wide text-gold-pale"
          onClick={() => setOpen(false)}
        >
          VEYRA
        </Link>

        {/* self-end + -mb-4 cancels the Container's own bottom padding just
            for this element, so the tabs' bottom edge lands flush with the
            header's actual bottom edge — like folder tabs anchored to the
            bottom of the binder — while the wordmark and button on either
            side stay vertically centered as before. */}
        <nav className="hidden items-end gap-3 self-end md:-mb-4 md:flex" aria-label="Primary">
          {NAV.map((item) => (
            <NavTab key={item.to} to={item.to} label={item.label} end={item.to === '/'} />
          ))}
        </nav>

        <div className="hidden md:block">
          <Button variant="onCloth" to="/book-call">
            Book a call
          </Button>
        </div>

        <button
          type="button"
          className="text-paper-bright md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? 'close' : 'menu'} className="h-6 w-6" />
        </button>
      </Container>

      {/* Always rendered so the open/close state can actually transition —
          a grid-template-rows collapse rather than mount/unmount, gated
          off entirely under prefers-reduced-motion. inert removes the
          closed menu's links from tab order and the accessibility tree
          without needing display:none, which would kill the transition. */}
      <div
        className={`grid overflow-hidden transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none md:hidden ${
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        {/* min-h-0 alone can't collapse this grid item to zero — padding is
            added on top of whatever height is computed and can't shrink
            with it, so it lives on an inner wrapper instead of the grid
            item itself. */}
        <nav className="min-h-0" aria-label="Primary" inert={!open}>
          <div className="border-t border-cloth-deep px-6 pb-6 pt-2">
            <ul className="flex flex-col">
              {NAV.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    viewTransition
                    onClick={() => setOpen(false)}
                    className={mobileTabClass}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="mt-4">
              <Button
                variant="onCloth"
                to="/book-call"
                className="w-full justify-center"
                onClick={() => setOpen(false)}
              >
                Book a call
              </Button>
            </div>
          </div>
        </nav>
      </div>
    </header>
  )
}
