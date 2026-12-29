import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import test from 'node:test'
import { Client, StreamableHTTPClientTransport } from '@modelcontextprotocol/client'
import { projects } from '../src/data/portfolio.js'
import { indexableRoutes, routeSeo } from '../src/seo.js'
import worker from '../worker/index.js'
import { searchSections } from '../worker/mcp.js'

const origin = 'https://luisangelparada.com'
const endpoint = `${origin}/mcp`
const env = {
  ASSETS: {
    async fetch(request) {
      try {
        return new Response(await readFile(resolve(import.meta.dirname, '../dist', `.${new URL(request.url).pathname}`)))
      } catch {
        return new Response('Not found', { status: 404 })
      }
    },
  },
}
const send = (path, init) => worker.fetch(new Request(`${origin}${path}`, init), env)

async function connect(mode) {
  const client = new Client({ name: 'portfolio-test', version: '1.0.0' }, { versionNegotiation: { mode } })
  await client.connect(new StreamableHTTPClientTransport(new URL(endpoint), {
    fetch: (url, init) => worker.fetch(new Request(url, init), env),
  }))
  return client
}

for (const mode of ['legacy', 'auto']) {
  test(`an MCP client can list and call every tool (${mode} protocol)`, async () => {
    const client = await connect(mode)
    try {
      assert.equal(client.getServerVersion().name, 'com.luisangelparada/portfolio')
      assert.match(client.getInstructions(), /Report only what the pages say/)

      const { tools } = await client.listTools()
      assert.deepEqual(tools.map(({ name }) => name).sort(), ['get_profile', 'read_page', 'search_portfolio'])
      for (const { annotations } of tools) assert.equal(annotations.readOnlyHint, true)

      const profile = await client.callTool({ name: 'get_profile', arguments: {} })
      assert.match(profile.content[0].text, /26 people in the organisation/)
      assert.match(profile.content[0].text, /Global Head of Digital Engineering/)
      for (const { title } of projects) assert.ok(profile.content[0].text.includes(title), title)
      assert.match(profile.content[0].text, /Network and security: DNS, TLS, zones, redirect rules, WAF, Zero Trust/)
      assert.match(profile.content[0].text, /Languages: Spanish, native; English, C1/)
      assert.match(profile.content[0].text, /Brands on the platform: Breitling, Gallet, Universal Genève\./)
      assert.match(profile.content[0].text, /Cloudflare Immerse Zurich, 17 November 2026/)
      assert.match(profile.content[0].text, /https:\/\/careers\.luisangelparada\.com\/demo/)
      assert.doesNotMatch(profile.content[0].text, /undefined|\[object/)

      const search = await client.callTool({ name: 'search_portfolio', arguments: { query: 'LangGraph retrieval' } })
      assert.match(search.content[0].text, /Source: https:\/\/luisangelparada\.com\/work\/applied-ai-product-discovery/)

      const nothing = await client.callTool({ name: 'search_portfolio', arguments: { query: 'zzzunknown' } })
      assert.match(nothing.content[0].text, /does not mean Luis has no experience/)
      assert.ok(!nothing.isError)
    } finally {
      await client.close()
    }
  })
}

test('read_page returns every indexable page and nothing else', async () => {
  const client = await connect('auto')
  try {
    for (const path of indexableRoutes) {
      const call = client.callTool({ name: 'read_page', arguments: { path } })
      if (routeSeo[path].robots?.includes('noindex')) {
        assert.ok(await call.then(({ isError }) => isError, () => true), `${path} must stay unavailable`)
        continue
      }
      const { content: [{ text }], isError } = await call
      assert.ok(!isError, path)
      assert.ok(text.includes(`url: "${origin}${path}"`), path)
      assert.ok(text.length > 500, path)
      assert.doesNotMatch(text, /## Structured data/)
    }
    const traversal = client.callTool({ name: 'read_page', arguments: { path: '/../index.html' } })
    assert.ok(await traversal.then(({ isError }) => isError, () => true))
  } finally {
    await client.close()
  }
})

test('Career Finder is not described as invite-only', async () => {
  for (const file of ['index.html', 'leadership-profile/index.html', 'ai-delivery/index.html', 'llms.txt']) {
    const text = await readFile(resolve(import.meta.dirname, '../dist', file), 'utf8')
    assert.match(text, /Career Finder/, file)
    assert.doesNotMatch(text, /invite-only/i, file)
  }
})

test('the software factory is never called AI-DLC', async () => {
  const pages = [...Object.keys(routeSeo).map((route) => `.${route}/index.html`), 'llms.txt']
  for (const page of pages) {
    const text = await readFile(resolve(import.meta.dirname, '../dist', page), 'utf8')
    // The AWS methodology keeps its own name where it is cited.
    assert.doesNotMatch(text.replaceAll('AWS AI-DLC methodology', ''), /AI-DLC/i, page)
  }
  const factoryPage = await readFile(resolve(import.meta.dirname, '../dist/ai-delivery/index.html'), 'utf8')
  assert.match(factoryPage, /L3 software factory/)
})

test('case studies do not name the employer', async () => {
  for (const path of indexableRoutes.filter((route) => route.startsWith('/work/'))) {
    const html = await readFile(resolve(import.meta.dirname, '../dist', `.${path}`, 'index.html'), 'utf8')
    assert.doesNotMatch(html, /Breitling|Gallet|Universal Gen/i, path)
  }
})

test('search ignores filler words, treats input as text and ranks headings first', () => {
  const documents = [
    { path: '/a', markdown: '---\ntitle: "Kubernetes"\n---\n\n# Intro\n\nWe mention Kubernetes once.' },
    { path: '/b', markdown: '# Other\n\nNothing.\n\n## Kubernetes platform\n\nKubernetes operations.' },
  ]
  const paths = (query) => searchSections(documents, query).map(({ path }) => path)
  assert.deepEqual(paths('Does Luis have Kubernetes experience?'), ['/b', '/a'])
  assert.deepEqual(paths('what is the'), [])
  const common = ['x', 'y', 'z'].map((path) => ({ path, markdown: '# Experience\n\nExperience, experience.' }))
  const rare = { path: '/rare', markdown: '# Tools\n\nKubernetes.' }
  assert.equal(searchSections([...common, rare], 'Kubernetes experience')[0].path, '/rare')
  const nested = [{ path: '/c', markdown: '## Steps\n\n1.  First\n\n    #### Discover\n\n    Use cases.\n\n2.  Second\n\n    #### Release\n\n    Human approval.' }]
  assert.match(searchSections(nested, 'approval')[0].section, /^#### Release/)
  assert.deepEqual(paths('(.*)+ ['), [])
})

test('the server card and catalog describe the running server', async () => {
  const catalogResponse = await send('/.well-known/ai-catalog.json')
  assert.equal(catalogResponse.headers.get('Content-Type'), 'application/ai-catalog+json')
  const [entry] = (await catalogResponse.json()).entries

  const cardResponse = await send(new URL(entry.url).pathname)
  assert.equal(cardResponse.headers.get('Content-Type'), entry.type)
  assert.equal(cardResponse.headers.get('Access-Control-Allow-Origin'), '*')
  const card = await cardResponse.json()
  assert.match(card.name, /^[a-zA-Z0-9.-]+\/[a-zA-Z0-9._-]+$/)
  assert.ok(card.description.length <= 100 && card.title.length <= 100)
  assert.equal(card.remotes[0].url, endpoint)

  const [modern, ...older] = card.remotes[0].supportedProtocolVersions
  const client = await connect({ pin: modern })
  assert.equal(client.getNegotiatedProtocolVersion(), modern)
  assert.equal(client.getServerVersion().name, card.name)
  assert.equal(client.getServerVersion().version, card.version)
  await client.close()
  for (const protocolVersion of older) {
    const response = await send('/mcp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' },
      body: JSON.stringify({
        jsonrpc: '2.0', id: 1, method: 'initialize',
        params: { protocolVersion, capabilities: {}, clientInfo: { name: 'test', version: '1' } },
      }),
    })
    assert.ok((await response.text()).includes(`"protocolVersion":"${protocolVersion}"`), protocolVersion)
  }

  const cached = await send('/mcp/server-card', { headers: { 'If-None-Match': cardResponse.headers.get('ETag') } })
  assert.equal(cached.status, 304)
  assert.equal((await send('/mcp/server-card', { method: 'POST' })).status, 405)
})

test('the endpoint handles browsers, preflights, oversized and malformed requests', async () => {
  const browser = await send('/mcp', { headers: { Accept: 'text/html,*/*;q=0.8' } })
  assert.equal(browser.status, 200)
  assert.match(await browser.text(), /custom connector/)
  assert.equal(browser.headers.get('X-Content-Type-Options'), 'nosniff')

  const preflight = await send('/mcp', { method: 'OPTIONS', headers: { Origin: 'https://example.com' } })
  assert.equal(preflight.status, 204)
  assert.equal(preflight.headers.get('Access-Control-Allow-Headers'), '*')

  assert.equal((await send('/mcp', { headers: { Accept: 'text/event-stream' } })).status, 405)

  const headers = { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' }
  assert.equal((await send('/mcp', { method: 'POST', headers, body: ' '.repeat(70 * 1024) })).status, 413)
  assert.equal((await send('/mcp', { method: 'POST', headers, body: '{broken' })).status, 400)
})
