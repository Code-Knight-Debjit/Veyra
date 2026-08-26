import { Link } from 'react-router-dom'

const BASE =
  'inline-flex items-center gap-2 font-caption text-small uppercase tracking-[0.08em] transition-colors duration-150'

const VARIANTS = {
  // Gold blocked into cloth.
  primary: 'px-6 py-3 bg-gold text-cloth-deep shadow-block hover:bg-gold-pale',
  // Ruled onto the sheet.
  secondary:
    'px-6 py-3 bg-paper-bright text-ink border border-paper-edge border-b-2 border-b-inkblue hover:border-b-gold',
  // Ink with a rule under it.
  quiet:
    'px-0 py-1 bg-transparent text-ink border-b border-ink hover:text-inkblue hover:border-inkblue',
  // Outlined, for use on cloth and marbled tones.
  onCloth:
    'px-6 py-3 bg-transparent text-gold-pale border border-gold-pale hover:bg-gold-pale/10',
}

export default function Button({
  variant = 'primary',
  as,
  to,
  href,
  className = '',
  children,
  ...props
}) {
  const variantClass = VARIANTS[variant] ?? VARIANTS.primary
  const classes = `${BASE} ${variantClass} ${className}`

  if (to) {
    return (
      <Link to={to} viewTransition className={classes} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  const As = as || 'button'
  return (
    <As className={classes} {...props}>
      {children}
    </As>
  )
}
