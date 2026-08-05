export default function Card({ openable = false, className = '', children, ...props }) {
  return (
    <div
      className={`group relative rounded-leaf border border-paper-edge bg-paper-bright p-6 md:p-8 ${
        openable
          ? 'cursor-pointer shadow-lift transition-transform duration-200 hover:-translate-y-1'
          : 'shadow-lift'
      } ${className}`}
      {...props}
    >
      {openable && (
        <span className="absolute inset-x-0 top-0 h-0 bg-gold transition-all duration-200 group-hover:h-1" />
      )}
      {children}
    </div>
  )
}
