import Icon from './Icon.jsx'

// A blank ruled leaf — the standard for anything requiring proof VEYRA
// doesn't have yet. Never replace this with invented content.
export default function EmptyState({ title, description, action, className = '' }) {
  return (
    <div
      className={`ruled-sheet rounded-leaf border border-paper-edge bg-paper-bright/40 px-gutter py-stack-lg text-center ${className}`}
    >
      <Icon name="fileText" className="mx-auto h-8 w-8 text-ink-mute" />
      <h3 className="mt-stack-sm font-display text-h3 text-ink">{title}</h3>
      {description && (
        <p className="mx-auto mt-3 max-w-[32rem] text-body-lg text-ink-soft">{description}</p>
      )}
      {action && <div className="mt-stack flex justify-center">{action}</div>}
    </div>
  )
}
