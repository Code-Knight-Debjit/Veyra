const SITE_URL = 'https://veyra.works'

// React 19 hoists <title>/<meta>/<link> rendered anywhere in the tree into
// <head> automatically — no react-helmet-async dependency needed.
export default function Seo({ title, description, path = '/', noindex = false }) {
  const url = `${SITE_URL}${path}`
  const fullTitle = title ? `${title} — VEYRA` : 'VEYRA — Your business, thriving online.'

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {noindex ? <meta name="robots" content="noindex" /> : <link rel="canonical" href={url} />}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
    </>
  )
}
