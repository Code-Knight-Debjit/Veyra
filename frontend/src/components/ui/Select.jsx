import Icon from './Icon.jsx'

export default function Select({ error, className = '', children, ...props }) {
  return (
    <div className="relative">
      <select
        className={`w-full appearance-none rounded-none border-0 border-b bg-transparent px-1 py-2 pr-7 font-sans text-body text-ink focus:outline-none ${
          error ? 'border-red-ink' : 'border-ink-soft/50 focus:border-inkblue'
        } ${className}`}
        {...props}
      >
        {children}
      </select>
      <Icon
        name="chevronDown"
        className="pointer-events-none absolute right-1 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-mute"
      />
    </div>
  )
}
