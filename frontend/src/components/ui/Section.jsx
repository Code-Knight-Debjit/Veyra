const TONES = {
  sheet: 'bg-paper text-ink',
  leaf: 'bg-paper-bright text-ink',
  cloth: 'bg-cloth text-paper-bright',
  marbled: 'tone-marbled',
}

const SPACING = {
  sm: 'py-section-sm',
  default: 'py-section',
  lg: 'py-section-lg',
}

const SURFACE_TONES = new Set(['cloth', 'marbled'])

// Falls back to defaults rather than emitting `undefined` in a className
// for an unrecognised tone/spacing — DESIGN.md's rule for this component.
export default function Section({
  tone = 'sheet',
  spacing = 'default',
  ruled = false,
  as: As = 'section',
  className = '',
  children,
  ...props
}) {
  const toneClass = TONES[tone] ?? TONES.sheet
  const spacingClass = SPACING[spacing] ?? SPACING.default
  const dataSurface = SURFACE_TONES.has(tone) ? tone : undefined

  return (
    <As
      data-surface={dataSurface}
      className={`${toneClass} ${spacingClass} ${ruled ? 'ruled-sheet' : ''} ${className}`}
      {...props}
    >
      {children}
    </As>
  )
}
