import Tag from './Tag.jsx'

export default function LedgerEntry({ folio, title, description, tags = [], className = '' }) {
  return (
    <div
      className={`ledger-grid gap-x-6 border-b border-rule/60 py-stack-sm last:border-b-0 md:py-stack ${className}`}
      style={{ '--ledger-cols': 'var(--spacing-folio) 1fr' }}
    >
      <div className="tabular pt-1 font-caption text-caption text-ink-mute">{folio}</div>
      <div>
        <h3 className="font-display text-h4 text-ink">{title}</h3>
        {description && (
          <p className="mt-2 max-w-[42rem] text-body text-ink-soft">{description}</p>
        )}
        {tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
