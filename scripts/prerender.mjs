import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { getSeoForPath, getStructuredData, indexableRoutes } from '../src/seo.js'
import { createMarkdown, markdownAssetPath } from './markdown.mjs'

const rootDirectory = resolve(import.meta.dirname, '..')
const outputDirectory = resolve(rootDirectory, 'dist')
const template = await readFile(resolve(outputDirectory, 'index.html'), 'utf8')
const serverBundle = await import(pathToFileURL(resolve(rootDirectory, 'dist-ssr/entry-server.js')))
const fontPreloads = (await readdir(resolve(outputDirectory, 'assets')))
  .filter((file) => file.endsWith('.woff2'))
  .map((file) => `    <link rel="preload" as="font" type="font/woff2" href="/assets/${file}" crossorigin />\n`)
  .join('')
const isoDateTimeWithZone = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:Z|[+-]\d{2}:\d{2})$/

function escapeAttribute(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function setMeta(html, attribute, key, content) {
  const expression = new RegExp(`<meta\\s+[^>]*${attribute}="${key}"[^>]*>`, 'i')
  const tag = `<meta ${attribute}="${key}" content="${escapeAttribute(content)}" />`
  return expression.test(html) ? html.replace(expression, tag) : html.replace('</head>', `    ${tag}\n  </head>`)
}

function createHtml(pathname) {
  const seo = getSeoForPath(pathname)
  const structuredData = getStructuredData(pathname)
  for (const item of structuredData?.['@graph'] || []) {
    if (item.dateModified && (
      !isoDateTimeWithZone.test(item.dateModified) || Number.isNaN(Date.parse(item.dateModified))
    )) {
      throw new Error(`Invalid dateModified for ${pathname}: expected an ISO 8601 date-time with timezone`)
    }
  }
  const rendered = serverBundle.render(pathname)
  const resourceHints = rendered.match(/<link\s+rel="preload"[^>]*\/?>/gi) || []
  const appMarkup = rendered.replace(/<link\s+rel="preload"[^>]*\/?>/gi, '')
  let html = template.replace(
    '<div id="root"></div>',
    `<div id="root">${appMarkup}</div>`,
  )

  // Match the theme class App.jsx sets, so the first paint has the right background.
  if (pathname === '/ai-delivery') {
    html = html.replace('<body class="portfolio-mode">', '<body class="ai-mode">')
    html = html.replace(/(<meta name="theme-color"[^>]*content=")[^"]*/g, '$1#080808')
  }

  if (resourceHints.length) {
    html = html.replace('</head>', `    ${resourceHints.join('\n    ')}\n  </head>`)
  }

  html = html.replace('</head>', `${fontPreloads}  </head>`)

  if (pathname === '/') {
    // The inverse of NATIVE_QUERY in NativeShell.jsx, whose layout hides this image.
    html = html.replace(
      '</head>',
      '    <link rel="preload" as="image" href="/assets/portfolio-systems.webp" media="(min-width: 1401px), (min-width: 1181px) and (pointer: fine), (min-width: 1181px) and (pointer: none)" fetchpriority="high" />\n  </head>',
    )
  }

  html = html.replace(/<title>[^<]*<\/title>/i, `<title>${escapeAttribute(seo.title)}</title>`)
  html = setMeta(html, 'name', 'description', seo.description)
  html = setMeta(html, 'name', 'robots', seo.robots)
  html = setMeta(html, 'property', 'og:type', seo.openGraphType)
  html = setMeta(html, 'property', 'og:title', seo.shareTitle)
  html = setMeta(html, 'property', 'og:description', seo.shareDescription)
  html = setMeta(html, 'property', 'og:image', seo.imageUrl || `https://luisangelparada.com${seo.image}`)
  html = setMeta(html, 'property', 'og:image:alt', seo.imageAlt)
  html = setMeta(html, 'property', 'og:image:type', 'image/png')
  html = setMeta(html, 'property', 'og:image:width', String(seo.imageWidth))
  html = setMeta(html, 'property', 'og:image:height', String(seo.imageHeight))
  html = setMeta(html, 'name', 'twitter:title', seo.shareTitle)
  html = setMeta(html, 'name', 'twitter:description', seo.shareDescription)
  html = setMeta(html, 'name', 'twitter:image', seo.imageUrl || `https://luisangelparada.com${seo.image}`)
  html = setMeta(html, 'name', 'twitter:image:alt', seo.imageAlt)

  if (seo.canonical) {
    html = html.replace(
      /<link\s+rel="canonical"[^>]*>/i,
      `<link rel="canonical" href="${seo.canonical}" />`,
    )
    html = setMeta(html, 'property', 'og:url', seo.canonical)
  } else {
    html = html.replace(/\s*<link\s+rel="canonical"[^>]*>\s*/i, '\n')
    html = html.replace(/\s*<meta\s+[^>]*property="og:url"[^>]*>\s*/i, '\n')
  }

  if (structuredData) {
    const json = JSON.stringify(structuredData).replaceAll('<', '\\u003c')
    html = html.replace('</head>', `    <script id="seo-jsonld" type="application/ld+json">${json}</script>\n  </head>`)
  }

  return `<!doctype html>${html.split('<!doctype html>').pop()}`
}

for (const pathname of indexableRoutes) {
  const outputPath = pathname === '/'
    ? resolve(outputDirectory, 'index.html')
    : resolve(outputDirectory, pathname.slice(1), 'index.html')
  await mkdir(dirname(outputPath), { recursive: true })
  const html = createHtml(pathname)
  await writeFile(outputPath, html)
  const markdownPath = resolve(outputDirectory, markdownAssetPath(pathname).slice(1))
  await mkdir(dirname(markdownPath), { recursive: true })
  await writeFile(markdownPath, createMarkdown(html, getSeoForPath(pathname)))
}

await writeFile(resolve(outputDirectory, '404.html'), createHtml('/404'))
