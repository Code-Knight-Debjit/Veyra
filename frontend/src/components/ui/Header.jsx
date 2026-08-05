import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import Container from './Container.jsx'
import Icon from './Icon.jsx'
import Button from './Button.jsx'

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/work', label: 'Work' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

const tabClass = ({ isActive }) =>
  `flex items-center px-4 py-2 font-caption text-small uppercase tracking-[0.06em] transition-colors duration-150 ${
    isActive
      ? 'bg-buff text-cloth-deep shadow-[inset_0_-3px_0_var(--color-gold)]'
      : 'text-paper-bright/85 hover:bg-cloth-deep hover:text-gold-pale'
  }`

const mobileTabClass = ({ isActive }) =>
  `block py-3 font-caption text-small uppercase tracking-[0.06em] ${
    isActive ? 'text-gold-pale' : 'text-paper-bright/85'
  }`

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header data-surface="cloth" className="bg-cloth text-paper-bright">
      <Container width="wide" className="flex items-center justify-between py-4">
        <Link
          to="/"
          className="font-display text-h4 tracking-wide text-gold-pale"
          onClick={() => setOpen(false)}
        >
          VEYRA
        </Link>

        <nav className="hidden items-stretch gap-1 md:flex" aria-label="Primary">
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={tabClass}>
              {item.label}
            </NavLink>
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
        <nav
          className="min-h-0 border-t border-cloth-deep bg-cloth px-6 pb-6 pt-2"
          aria-label="Primary"
          inert={!open}
        >
          <ul className="flex flex-col">
            {NAV.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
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
        </nav>
      </div>
    </header>
  )
}
