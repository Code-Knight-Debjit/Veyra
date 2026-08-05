const WIDTHS = {
  narrow: 'max-w-narrow',
  content: 'max-w-content',
  wide: 'max-w-wide',
}

export default function Container({
  width = 'content',
  className = '',
  children,
  ...props
}) {
  const widthClass = WIDTHS[width] ?? WIDTHS.content
  return (
    <div className={`mx-auto w-full px-6 md:px-10 ${widthClass} ${className}`} {...props}>
      {children}
    </div>
  )
}
