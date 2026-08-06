import { forwardRef } from 'react'

// A single page inside the Services flip-book. forwardRef is required by
// react-pageflip — it measures and transforms this element directly.
const BookPage = forwardRef(function BookPage({ children, tone = 'paper', className = '' }, ref) {
  const toneClass =
    tone === 'cloth'
      ? 'tone-marbled text-gold-pale'
      : 'ruled-sheet bg-paper-bright text-ink'

  return (
    <div ref={ref} className={`h-full w-full overflow-hidden border border-paper-edge ${toneClass} ${className}`}>
      <div className="flex h-full flex-col p-6 sm:p-8">{children}</div>
    </div>
  )
})

export default BookPage
