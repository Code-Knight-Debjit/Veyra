export default function Field({ label, htmlFor, error, hint, children }) {
  return (
    <div className="flex flex-col gap-2">
      {label && (
        <label
          htmlFor={htmlFor}
          className="font-caption text-small uppercase tracking-[0.06em] text-ink-soft"
        >
          {label}
        </label>
      )}
      {children}
      {error ? (
        <p className="text-small text-red-ink">{error}</p>
      ) : hint ? (
        <p className="text-small text-ink-mute">{hint}</p>
      ) : null}
    </div>
  )
}
