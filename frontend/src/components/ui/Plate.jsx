// A photograph, framed like a leaf tipped into the book. Never place on a
// `marbled` Section — that tone stays the one drenched, photo-free moment
// per page (DESIGN.md).
export default function Plate({ src, alt, caption, className = '' }) {
  return (
    <figure className={className}>
      <img src={src} alt={alt} className="plate-img h-auto w-full object-cover" />
      {caption && (
        <figcaption className="mt-2 font-caption text-caption uppercase tracking-[0.06em] text-ink-mute">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
