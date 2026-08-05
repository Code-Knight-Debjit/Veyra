export default function TextInput({ error, className = '', ...props }) {
  return (
    <input
      className={`w-full rounded-none border-0 border-b bg-transparent px-1 py-2 font-sans text-body text-ink placeholder:text-ink-mute focus:outline-none ${
        error ? 'border-red-ink' : 'border-ink-soft/50 focus:border-inkblue'
      } ${className}`}
      {...props}
    />
  )
}
