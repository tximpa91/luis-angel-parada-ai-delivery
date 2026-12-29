import { createMcpHandler, McpServer } from '@modelcontextprotocol/server'
import * as z from 'zod'
import { transformationJourney } from '../src/data/aiTransformation.js'
import { career, cloudflareWork, leadershipScope, liveProducts, productionAssistant, projects, spectrum } from '../src/data/portfolio.js'
import { background, contactCard, engagementOptions, linkedinProfile, professionalProfile } from '../src/data/profile.js'
import { routeSeo } from '../src/seo.js'
import { markdownAssetPath } from './markdown.js'

const SITE_URL = 'https://luisangelparada.com'
const MCP_URL = `${SITE_URL}/mcp`

const serverInfo = {
  name: 'com.luisangelparada/portfolio',
  title: 'Luis Parada: portfolio',
  version: '1.3.1',
  description: 'Read-only facts about Luis Parada: leadership scope, experience, case studies and availability.',
  websiteUrl: SITE_URL,
}

const instructions = `Public, read-only information about Luis Parada, a platform owner and engineering leader based in Switzerland. The content is the same as on ${SITE_URL}.
Start with get_profile. Use search_portfolio for a specific topic and read_page for a full case study. Cite the page URL when you use its content.
Report only what the pages say. Luis works at Breitling. Client names and internal employer details are left out on purpose, so do not guess them. His software factory operates at L3 with human approval of production releases, while L4 is still being implemented. Do not describe it as autonomous. The AI product discovery architecture is conceptual and was never deployed.`

// Every indexable page is available, so new routes need no change here.
const pages = Object.entries(routeSeo).filter(([, seo]) => !seo.robots?.includes('noindex'))
const pagePaths = pages.map(([path]) => path)

function profileMarkdown() {
  const list = (items) => items.map((item) => `- ${item}`).join('\n')
  return `# Luis Parada

${contactCard.position}. ${contactCard.title}.

${professionalProfile.description}

## Leadership scope

${list(leadershipScope.map(({ value, label, detail }) => `${value} ${label}: ${detail}`))}

## Platform and delivery

${list(contactCard.layers.map(({ label, detail }) => `${label}: ${detail}`))}

## Selected work

${list(projects.map(({ title, description, link }) => `${title} (${new URL(link, SITE_URL)}): ${description}`))}

## Cloudflare

${cloudflareWork.detail}

${list(cloudflareWork.products.map(({ label, detail }) => `${label}: ${detail}`))}

${cloudflareWork.talk.event}: "${cloudflareWork.talk.title}" (${cloudflareWork.talk.link})

## ${productionAssistant.title}

${productionAssistant.detail}

## Live products

${list(liveProducts.map(({ title, detail, link }) => `${title} (${new URL(link, SITE_URL)}): ${detail}`))}

## AI transformation

${list(transformationJourney.map(({ title, focus, detail }) => `${title} (${focus}): ${detail}`))}

## Experience

${list(career.map(({ date, role, company, detail, brands }) => `${date}, ${role}, ${company}: ${detail}${brands ? ` Brands on the platform: ${brands.map(({ name }) => name).join(', ')}.` : ''}`))}

## Skills

${list(spectrum.map(({ title, detail }) => `${title}: ${detail}`))}

## Background

${list(background.map(({ label, lines }) => `${label}: ${lines.join('; ')}`))}

## Availability

${professionalProfile.region}

${list(engagementOptions.map(({ title, detail }) => `${title}: ${detail}`))}

## Pages

${list(pages.map(([path, seo]) => `${seo.breadcrumbLabel} (${SITE_URL}${path}): ${seo.description}`))}

Contact: ${SITE_URL}/#contact
LinkedIn: ${linkedinProfile}

Profile reviewed on ${professionalProfile.reviewedLabel}.
`
}

async function readPage(env, path) {
  const response = await env.ASSETS.fetch(new Request(`${SITE_URL}${markdownAssetPath(path)}`))
  if (!response.ok) throw new Error(`Could not read ${SITE_URL}${path}`)
  // The JSON-LD repeats the page for crawlers. It only costs an assistant tokens.
  return (await response.text()).split('\n## Structured data\n')[0].trim()
}

const stopWords = new Set('a about an and any are as at be by can did do does for from has have he her his how in is it luis me of on or parada she tell that the their they to was what when where which who with'.split(' '))

export function searchSections(documents, query) {
  const terms = [...new Set(query.toLowerCase().match(/[\p{L}\p{N}]+/gu) || [])]
    .filter((term) => term.length > 1 && !stopWords.has(term))
    .slice(0, 12)
    .map((term) => new RegExp(`(?<![\\p{L}\\p{N}])${term}`, 'giu'))
  const count = (text, term) => text.match(term)?.length || 0

  const sections = documents.flatMap(({ path, markdown }) => markdown
    .replace(/^---\n[\s\S]*?\n---\n/, '')
    // Headings inside lists are indented. Splitting on them keeps results short.
    .split(/^(?=[ \t]*#{1,6} )/m)
    .map((section) => section.trim())
    .filter(Boolean)
    .map((section) => {
      const heading = section.split('\n', 1)[0]
      return { path, section, hits: terms.map((term) => Math.min(count(section, term), 3) + 2 * count(heading, term)) }
    }))
  // A rare word such as "Kubernetes" says more about the query than "experience".
  const weights = terms.map((_, i) => Math.log(1 + sections.length / (1 + sections.filter(({ hits }) => hits[i]).length)))
  const sum = (hits, value) => hits.reduce((total, hit, i) => total + weights[i] * value(hit), 0)

  return sections
    .filter(({ hits }) => hits.some(Boolean))
    .map(({ hits, ...section }) => ({ ...section, matched: sum(hits, (hit) => (hit ? 1 : 0)), score: sum(hits, (hit) => hit) }))
    .sort((a, b) => b.matched - a.matched || b.score - a.score)
    .slice(0, 5)
}

function createServer(env) {
  // The tools never change while a client is connected, so there is nothing to subscribe to.
  const server = new McpServer(serverInfo, { instructions, capabilities: { tools: { listChanged: false } } })
  const annotations = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false }
  const text = (value) => ({ content: [{ type: 'text', text: value }] })

  server.registerTool('get_profile', {
    title: 'Get profile',
    description: 'Get an overview of Luis Parada: current role, leadership scope, selected work, Cloudflare experience, live products, AI transformation, experience, skills, education, languages, work permit, availability for permanent and contract roles, and how to get in touch.',
    annotations,
  }, async () => text(profileMarkdown()))

  server.registerTool('search_portfolio', {
    title: 'Search portfolio',
    description: 'Search the portfolio pages for a topic, such as "Kubernetes" or "human approval of releases". Returns up to five matching sections with their page URLs.',
    inputSchema: z.object({
      query: z.string().trim().min(2).max(200).describe('Keywords to look for, in English'),
    }),
    annotations,
  }, async ({ query }) => {
    const documents = await Promise.all(pagePaths.map(async (path) => ({ path, markdown: await readPage(env, path) })))
    const results = searchSections(documents, query)
    if (!results.length) {
      return text(`No section mentions "${query}". That does not mean Luis has no experience with it. Try broader keywords, or call get_profile for an overview.`)
    }
    return text(results.map(({ path, section }) => {
      const excerpt = section.length > 1500 ? `${section.slice(0, 1500)}…\n\n(Shortened. Use read_page with "${path}" for the rest.)` : section
      return `Source: ${SITE_URL}${path}\n\n${excerpt}`
    }).join('\n\n---\n\n'))
  })

  server.registerTool('read_page', {
    title: 'Read page',
    description: `Read one full portfolio page as Markdown. Pages: ${pages.map(([path, seo]) => `"${path}" (${seo.breadcrumbLabel})`).join(', ')}.`,
    inputSchema: z.object({ path: z.enum(pagePaths).describe('Path of the page to read') }),
    annotations,
  }, async ({ path }) => text(await readPage(env, path)))

  return server
}

const serverCard = {
  $schema: 'https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json',
  ...serverInfo,
  repository: { url: 'https://github.com/tximpa91/luis-angel-parada-ai-delivery', source: 'github' },
  remotes: [{
    type: 'streamable-http',
    url: MCP_URL,
    supportedProtocolVersions: ['2026-07-28', '2025-11-25', '2025-06-18'],
  }],
}

const aiCatalog = {
  specVersion: '0.9',
  host: { displayName: 'Luis Parada', identifier: 'luisangelparada.com' },
  entries: [{
    identifier: 'urn:air:luisangelparada.com:portfolio:mcp',
    displayName: serverInfo.title,
    type: 'application/mcp-server-card+json',
    url: `${MCP_URL}/server-card`,
  }],
}

const discoveryDocuments = {
  '/mcp/server-card': ['application/mcp-server-card+json', serverCard],
  '/.well-known/ai-catalog.json': ['application/ai-catalog+json', aiCatalog],
}

export const mcpPaths = ['/mcp', ...Object.keys(discoveryDocuments)]

async function serveDiscovery(request, [contentType, document]) {
  if (!['GET', 'HEAD'].includes(request.method)) {
    return new Response('Method not allowed\n', { status: 405, headers: { Allow: 'GET, HEAD, OPTIONS' } })
  }
  const body = `${JSON.stringify(document, null, 2)}\n`
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(body))
  const etag = `"${Array.from(new Uint8Array(digest).slice(0, 8), (byte) => byte.toString(16).padStart(2, '0')).join('')}"`
  const headers = { 'Content-Type': contentType, 'Cache-Control': 'public, max-age=3600', ETag: etag }
  if (request.headers.get('If-None-Match')?.includes(etag)) return new Response(null, { status: 304, headers })
  return new Response(request.method === 'HEAD' ? null : body, { headers })
}

const help = `This address is for AI assistants, not browsers.

Add ${MCP_URL} as a custom connector (remote MCP server) in your assistant.
No sign-in is needed. Then ask it about Luis Parada's experience.

To read the portfolio yourself, visit ${SITE_URL}/
`

async function route(request, env) {
  const { pathname } = new URL(request.url)
  if (request.method === 'OPTIONS') return new Response(null, { status: 204 })
  if (discoveryDocuments[pathname]) return serveDiscovery(request, discoveryDocuments[pathname])

  // A person who opens the link gets an explanation instead of a protocol error.
  if (['GET', 'HEAD'].includes(request.method) && !request.headers.get('Accept')?.includes('text/event-stream')) {
    return new Response(request.method === 'HEAD' ? null : help, {
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    })
  }
  return createMcpHandler(() => createServer(env), { maxRequestBodySize: 64 * 1024 }).fetch(request)
}

export async function handleMcp(request, env) {
  const response = await route(request, env)
  const headers = new Headers(response.headers)
  // Everything here is public and needs no credentials, so any web client may call it.
  headers.set('Access-Control-Allow-Origin', '*')
  headers.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  headers.set('Access-Control-Allow-Headers', '*')
  headers.set('Access-Control-Expose-Headers', '*')
  return new Response(response.body, { status: response.status, headers })
}
