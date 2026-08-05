// A category divider row within a Ledger — not a numbered entry, so its
// folio cell stays empty rather than faking a folio number. Still uses the
// ledger-grid column split so its text clears the red column rule instead
// of running text straight through it, the way LedgerEntry's title does.
export default function LedgerHeading({ children, className = '' }) {
  return (
    <div
      className={`ledger-grid gap-x-6 pb-3 pt-stack first:pt-0 md:pt-stack-lg ${className}`}
      style={{ '--ledger-cols': 'var(--spacing-folio) 1fr' }}
    >
      <div aria-hidden="true" />
      <h3 className="font-caption text-small uppercase tracking-[0.1em] text-inkblue">
        {children}
      </h3>
    </div>
  )
}
