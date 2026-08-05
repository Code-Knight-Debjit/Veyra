// Authored SVG on a 24 grid at a single 1.75 stroke — DESIGN.md forbids
// unicode or emoji standing in for an icon.
const PATHS = {
  menu: ['M3 6h18', 'M3 12h18', 'M3 18h18'],
  close: ['M6 6l12 12', 'M18 6L6 18'],
  arrowRight: ['M4 12h16', 'M13 5l7 7-7 7'],
  arrowUpRight: ['M7 17L17 7', 'M9 7h8v8'],
  chevronDown: ['M5 8l7 7 7-7'],
  check: ['M4 12l5 5L20 6'],
  mail: ['M3 6h18v12H3z', 'M3 6l9 7 9-7'],
  phone: [
    'M6 3h4l2 5-2.5 1.5a12 12 0 0 0 6 6L19 13l2 2v4a2 2 0 0 1-2 2C10.6 21 3 13.4 3 4a2 2 0 0 1 2-2z',
  ],
  mapPin: [
    'M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11z',
    'M12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  ],
  calendar: ['M4 5h16v16H4z', 'M4 9h16', 'M8 3v4', 'M16 3v4'],
  quote: [
    'M5 7h4v5H6c0 2 1 3 3 3v2c-3 0-5-2-5-5V7z',
    'M14 7h4v5h-3c0 2 1 3 3 3v2c-3 0-5-2-5-5V7z',
  ],
  fileText: [
    'M6 3h8l4 4v14H6z',
    'M14 3v4h4',
    'M9 12h6',
    'M9 16h6',
  ],
}

export default function Icon({ name, className = '', ...props }) {
  const paths = PATHS[name]
  if (!paths) return null

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role="presentation"
      aria-hidden="true"
      {...props}
    >
      {paths.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  )
}
