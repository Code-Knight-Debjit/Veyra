export default function Tag({ children, className = '' }) {
  return (
    <span
      className={`inline-block border border-ink-mute/40 px-2 py-0.5 font-caption text-caption uppercase tracking-[0.06em] text-ink-mute ${className}`}
    >
      {children}
    </span>
  )
}
