// Writes the finished HTML, the meta tags, robots.txt, and sitemap.xml into dist/.
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { person, render, seo } from '../.ssr/entry-server.js'

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL
const site = (process.env.SITE_URL ?? (host ? `https://${host}` : 'https://neelesh-nishant.vercel.app')).replace(/\/$/, '')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: person.name,
  jobTitle: person.role,
  url: `${site}/`,
  email: `mailto:${person.email}`,
  address: { '@type': 'PostalAddress', addressLocality: person.city, addressCountry: 'IN' },
  alumniOf: 'Periyar Maniammai Institute of Science and Technology',
  sameAs: [person.linkedin, person.github],
}
const head = `<title>${esc(seo.title)}</title>
    <meta name="description" content="${esc(seo.description)}" />
    <link rel="canonical" href="${site}/" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${site}/" />
    <meta property="og:title" content="${esc(seo.title)}" />
    <meta property="og:description" content="${esc(seo.description)}" />
    <meta property="og:image" content="${site}/og.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${esc(seo.title)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`

const html = readFileSync('dist/index.html', 'utf8')
  .replace('<!--head-->', () => head)
  .replace('<!--app-->', () => render())
writeFileSync('dist/index.html', html)
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`)
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${site}/</loc></url></urlset>\n`)
rmSync('.ssr', { recursive: true, force: true })
console.log(`prerendered for ${site}`)
