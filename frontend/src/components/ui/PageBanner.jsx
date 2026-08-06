const SPACING = {
  sm: 'py-section-sm',
  default: 'py-section',
  lg: 'py-section-lg',
}

// A full-bleed photo hero — distinct from Plate (always a framed inline
// image). data-surface="cloth" so focus rings switch to pale gold per
// DESIGN.md rule #4, matching how cloth/marbled surfaces already behave.
export default function PageBanner({ image, spacing = 'lg', className = '', children }) {
  const spacingClass = SPACING[spacing] ?? SPACING.lg

  return (
    <section data-surface="cloth" className={`relative overflow-hidden ${spacingClass} ${className}`}>
      <img src={image} alt="" className="page-banner-photo absolute inset-0 h-full w-full object-cover" />
      <div className="page-banner-tint absolute inset-0" />
      <div className="relative">{children}</div>
    </section>
  )
}
