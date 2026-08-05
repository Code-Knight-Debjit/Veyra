export default function Ledger({ children, className = '' }) {
  return <div className={`ruled-ledger ${className}`}>{children}</div>
}
