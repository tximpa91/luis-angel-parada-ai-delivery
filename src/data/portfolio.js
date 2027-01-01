import { productDiscoveryReferences } from './references.js'

export const leadershipScope = [
  {
    value: '5',
    label: 'direct managers',
    detail: 'Leading through Backend, Frontend, DevOps, QA and Delivery management.',
  },
  {
    value: '26',
    label: 'people in the organisation',
    detail: 'A distributed engineering organisation designed for clear ownership and dependable delivery.',
  },
  {
    value: '6',
    label: 'countries',
    detail: 'Global collaboration across cultures, time zones and specialist partners.',
  },
  {
    value: 'End-to-end',
    label: 'operating scope',
    detail: 'Roadmap, hiring, vendor and budget decisions, SRE, incidents, FinOps and architecture.',
  },
]

export const projects = [
  {
    title: 'Global Commerce Platform',
    description:
      'Three brands, launched with the same engineering team and selling in 40 transactional markets. My architecture decision brought shared frontend and backend capabilities together with clear brand boundaries.',
    link: '/work/commerce-platform',
    cta: 'Explore the platform',
    image: '/assets/commerce-platform.webp',
    imageWidth: 1774,
    imageHeight: 887,
    tone: 'light',
  },
  {
    title: 'AI Engineering Transformation',
    description: 'I run a software factory in which specialist agents develop and test, and people approve production releases. It connects team practices, reusable skills and shared context.',
    link: '/ai-delivery',
    cta: 'Explore the transformation I can lead',
    image: '/assets/ai-delivery-system.webp',
    imageWidth: 1536,
    imageHeight: 1024,
    tone: 'dark',
    // The drawing has wide empty margins above and below, so the desktop print trims them.
    trim: true,
  },
  {
    title: 'AI Product Discovery Architecture',
    description:
      'An independent, non-deployed reference architecture for grounded product discovery and governed AI assistance.',
    link: '/work/applied-ai-product-discovery',
    cta: 'Explore the approach',
    image: '/assets/applied-ai-discovery.webp',
    imageWidth: 1774,
    imageHeight: 887,
    tone: 'light',
  },
  {
    title: 'Career Finder: AI Job Search',
    description:
      'A free job board with open sign-up that I built and run on Cloudflare. It searches public employer boards for each profile twice a day, uses Claude for fit estimates and deep research, and keeps a private shortlist.',
    link: 'https://careers.luisangelparada.com/demo',
    external: true,
    cta: 'Try the live demo',
    image: '/assets/career-finder-v2.png',
    screenshot: true,
    imageWidth: 1774,
    imageHeight: 887,
    tone: 'dark',
  },
  {
    title: 'Swiss Cyber Incident Map',
    description:
      'A public register of confirmed cyberattacks on organisations in Switzerland, by canton, company and sector. I built it and run it on Cloudflare. Every entry links to its sources, and I approve each new one before it is published.',
    link: 'https://swiss-cyber.luisangelparada.com/',
    external: true,
    cta: 'Open the map',
    image: '/assets/swiss-cyber-incident-map.webp',
    screenshot: true,
    imageWidth: 1774,
    imageHeight: 887,
    tone: 'light',
  },
  {
    title: 'pq-triage: Post-Quantum Triage',
    description:
      'An open-source tool I built in Rust. It reads a codebase and sorts its cryptography into three groups: change now, plan for later and leave alone. It also checks live TLS and comes as a skill for coding agents.',
    link: 'https://github.com/tximpa91/pq-triage',
    external: true,
    cta: 'See it on GitHub',
    image: '/assets/pq-triage.webp',
    screenshot: true,
    imageWidth: 1774,
    imageHeight: 887,
    tone: 'dark',
  },
]

export const career = [
  {
    date: '2026 to present',
    role: 'Global Head of Digital Engineering',
    company: 'Breitling',
    detail: 'Five direct managers and a 26-person organisation across six countries, with accountability for the technology roadmap, hiring, vendors, budgets, reliability and applied AI. The platform handles 550 million to 1 billion requests a month, depending on the season.',
    brands: [
      { name: 'Breitling', link: 'https://www.breitling.com/' },
      { name: 'Gallet', link: 'https://www.gallet.com/' },
      { name: 'Universal Genève', link: 'https://www.universalgeneve.com/' },
    ],
  },
  {
    date: '2024 to 2026',
    role: 'Delivery Lead, Digital Platforms',
    company: 'Breitling',
    detail: 'Led zero-to-production platform delivery, SDLC and release governance for a shared multibrand commerce architecture.',
  },
  {
    date: '2022 to 2024',
    role: 'Technical Lead Engineer',
    company: 'Beyond Pricing',
    detail: 'Led four engineers delivering event-driven integrations and production Go services.',
  },
  {
    date: '2022 to 2024',
    role: 'Cloud Platform Engineer & MongoDB PS Consultant',
    company: 'Cogniflare',
    detail: 'Concurrent professional-services engagement alongside Beyond Pricing, delivering enterprise architecture assessments, MongoDB training and cloud platform work through April 2024.',
  },
  {
    date: '2016 to 2022',
    role: 'Engineering foundations',
    company: 'Worldline · Techonrails · A3SEC · NAGRA · CEPSA',
    detail: 'Built the hands-on foundation across AWS migration, distributed systems, cybersecurity, product development and full-stack delivery.',
  },
]

export const spectrum = [
  {
    title: 'Leadership',
    detail: 'Engineering organisations, roadmaps, vendors, budgets, incident leadership',
  },
  {
    title: 'Applied AI',
    detail: 'RAG, agents, Bedrock, LangChain, LangGraph, software factories, evaluation, guardrails',
  },
  {
    title: 'Platforms',
    detail: 'AWS, Kubernetes, Terraform, Cloudflare (Workers, WAF, Zero Trust), Azure Service Bus, RQ, observability',
  },
  {
    title: 'Engineering',
    detail: 'Python, Go, TypeScript, distributed systems, APIs, data',
  },
]

// Products confirmed by Luis or already described in the commerce case study.
export const cloudflareWork = {
  title: 'Cloudflare, from DNS to AI',
  detail:
    'I proposed and led the Akamai-to-Cloudflare migration at Breitling. It took three months with no downtime and saves about USD 800,000 a year. I handled DNS, TLS, redirects and WAF myself, and still manage them with my team. I also run my own products on Cloudflare.',
  link: '/work/commerce-platform',
  cta: 'See the edge work in the platform case',
  products: [
    { label: 'Network and security', detail: 'DNS, TLS, zones, redirect rules, WAF, Zero Trust' },
    { label: 'Compute', detail: 'Workers, Snippets, Containers' },
    { label: 'Data and coordination', detail: 'Queues, Workflows, KV, D1, Durable Objects' },
    { label: 'AI', detail: 'AI Gateway' },
  ],
  talk: {
    title: 'Scaling Luxury E-Commerce: Infrastructure as Code, AI Gateways, and Edge Workers',
    event: 'My talk at Cloudflare Immerse Zurich, 17 November 2026',
    link: 'https://fieldmarketing.www.cloudflare.com/immerse-zurich-2026/session/4349512/scaling-luxury-e-commerce-infrastructure-as-code-ai-gateways-and-edge-workers',
    cta: 'See the session',
  },
}

// Separate from the conceptual product discovery architecture, which was never deployed.
export const productionAssistant = {
  title: 'AI assistant in production',
  detail:
    'I led the production delivery of the AI assistant on breitling.com. It uses retrieval-augmented generation on Amazon Bedrock for product discovery and recommendations, with guardrails and evaluation built in.',
}

export const liveProducts = [
  {
    title: 'Career Finder',
    detail:
      'A free AI job board with open sign-up that I built and run on Cloudflare Workers, D1 and Workflows. It searches public employer boards twice a day and uses Claude for fit estimates and deep research.',
    link: 'https://careers.luisangelparada.com/demo',
    cta: 'Try the live demo',
  },
  {
    title: 'Swiss Cyber Incident Map',
    detail:
      'A public register of confirmed cyberattacks on organisations in Switzerland. It runs on Cloudflare Workers and D1. A daily job uses Workers AI to look for new incidents, and nothing is published without my approval.',
    link: 'https://swiss-cyber.luisangelparada.com/',
    cta: 'Open the map',
  },
  {
    title: 'pq-triage',
    detail:
      'An open-source Rust tool that sorts post-quantum findings into change now, plan for later and leave alone. It reads Python, JavaScript, TypeScript and Go, checks live TLS, and installs as a skill in Claude Code, Codex and other coding agents.',
    link: 'https://github.com/tximpa91/pq-triage',
    cta: 'See it on GitHub',
  },
  {
    title: 'An MCP server for this portfolio',
    detail:
      'A public, read-only server that lets AI assistants look up my experience and case studies and link back to the source page. It runs on Cloudflare Workers.',
    link: '/#ask',
    cta: 'Connect your assistant',
  },
]

export const caseStudies = {
  '/work/commerce-platform': {
    number: 'Global commerce',
    breadcrumbLabel: 'Global Commerce Platform',
    status: 'Engineering leadership case study',
    editorialBasis:
      'First-hand engineering leadership case study focused on architecture decisions, delivery responsibilities and operational ownership. It describes the platform in general terms and leaves out internal implementation detail.',
    title: 'Multibrand commerce architecture. Three brands, one shared platform.',
    intro:
      'I own a distributed commerce platform and chose its multibrand architecture across frontend and backend. We launched three brands with the same engineering team, retaining distinct experiences and clear system boundaries.',
    platformDetail: true,
    summaryTitle: 'The platform challenge and my architecture decision.',
    summary: [
      ['Business challenge', 'Launch distinct brand experiences through shared capabilities, without growing the engineering team for each brand.'],
      ['My responsibility', 'Own architecture across frontend and backend, engineering delivery and operational accountability.'],
      ['Architecture decision', 'Share core capabilities with explicit brand boundaries. Coordinate distributed services through APIs, queues, topics and background workers.'],
      ['Result', 'Three brands launched with the same engineering team. The shared platform operates across 40 transactional markets while retaining distinct brand experiences.'],
    ],
    image: '/assets/commerce-platform.webp',
    imageAlt: 'Diagram of a cloud-native global commerce platform spanning markets, services and delivery pipelines',
    imageWidth: 1774,
    imageHeight: 887,
    facts: [
      { value: '40', label: 'transactional markets' },
      { value: '3', label: 'live brands' },
      { value: 'Async', label: 'queues, topics and workers' },
      { value: 'IaC', label: 'infrastructure and delivery' },
    ],
    roleSummary:
      'I own the platform direction, from multibrand architecture through engineering delivery and operational accountability.',
    decisions: [
      {
        title: 'One platform instead of duplicated stacks',
        detail: 'Chose shared frontend and backend capabilities with explicit brand boundaries. Build-time frontend selection, brand traits and common service contracts make reuse deliberate rather than accidental.',
      },
      {
        title: 'Delivery as an observable system',
        detail: 'Standardised infrastructure and delivery around Terraform, ArgoCD and operational telemetry so teams could release frequently with evidence.',
      },
      {
        title: 'Own the edge migration',
        detail: 'Led the staged Akamai-to-Cloudflare migration, connecting edge configuration, delivery planning and operational ownership.',
      },
    ],
    chapters: [
      {
        label: 'Context',
        title: 'One platform, distinct responsibilities.',
        copy: 'The architecture has to connect brand experiences, commerce state, customer systems, background work and operational ownership. Shared foundations must coexist with brand-specific capabilities and market rules.',
      },
      {
        label: 'System',
        title: 'More than synchronous services.',
        copy: 'Containerised services on AWS EKS operate alongside Azure queues and topics, RQ background jobs, persistent price scheduling, serverless asset processing and derived search/data models. Each execution model brings different recovery and consistency requirements.',
      },
      {
        label: 'Ownership',
        title: 'Shared architecture. Accountable operations.',
        copy: 'My scope connects the multibrand architecture, infrastructure and delivery foundations with operational ownership. The platform case includes the staged Akamai-to-Cloudflare migration and the responsibilities across services, integrations and engineering teams.',
      },
    ],
    ownership: 'Multibrand architecture · distributed systems · technology roadmap · delivery governance · operational ownership',
  },
  '/work/applied-ai-product-discovery': {
    number: 'Independent AI reference architecture',
    breadcrumbLabel: 'AI Product Discovery Architecture',
    status: 'Conceptual reference architecture, not deployed',
    editorialBasis:
      'Original conceptual reference architecture by Luis Parada. Technical choices are explained against public product documentation; the architecture has not been commissioned or deployed for an employer or client.',
    title: 'A technical blueprint for governed AI product discovery.',
    intro:
      'A personal, employer-neutral conceptual architecture for combining conversational guidance with trustworthy product context. It has not been commissioned or deployed for any employer or client.',
    summaryTitle: 'A grounded AI product discovery blueprint.',
    summary: [
      ['Design challenge', 'Answer open-ended product questions using approved catalogue data, availability and commercial rules.'],
      ['My contribution', 'An independent reference architecture connecting conversational intent, retrieval, agent orchestration and evaluation.'],
      ['Design decisions', 'LangGraph coordinates bounded workflows; hybrid RAG supplies product context; FastAPI and Bedrock define service and model boundaries.'],
      ['Deliverable', 'A conceptual technical blueprint with evaluation and guardrail design. It has not been commissioned or deployed for an employer or client.'],
    ],
    image: '/assets/applied-ai-discovery.webp',
    imageAlt: 'Conceptual AI product discovery architecture using LangGraph, hybrid retrieval and Bedrock',
    imageWidth: 1774,
    imageHeight: 887,
    facts: [
      { value: 'LangGraph', label: 'controlled agent workflow' },
      { value: 'Hybrid RAG', label: 'semantic + structured retrieval' },
      { value: 'RAGAS', label: 'regression evaluation' },
      { value: 'FastAPI', label: 'typed service boundary' },
    ],
    chapters: [
      {
        label: 'Product challenge',
        title: 'Conversation needs product truth.',
        copy: 'The reference system must understand open-ended intent while keeping recommendations anchored to approved attributes, availability and commercial rules. Unsupported answers fall back instead of becoming product advice.',
      },
      {
        label: 'Reference architecture',
        title: 'Orchestrate reasoning, retrieval and tools.',
        copy: 'FastAPI defines the service boundary while LangGraph coordinates intent classification, retrieval, bounded tool execution and response synthesis. Bedrock-hosted models use semantic search together with structured catalogue queries.',
      },
      {
        label: 'Quality and control',
        title: 'Evaluate the system, not only the answer.',
        copy: 'A golden test set and RAGAS-style measures cover faithfulness, relevance and retrieval quality. Citations, traces, guardrails and low-confidence fallbacks keep behaviour reviewable and human-led.',
      },
    ],
    flow: [
      'User intent',
      'Policy check',
      'Hybrid retrieval',
      'LangGraph workflow',
      'Bedrock model',
      'Grounded validation',
      'Cited response or safe fallback',
    ],
    questions: [
      {
        question: 'What does the reference system do?',
        answer: 'It illustrates how open-ended product questions can become grounded guidance by combining conversational intent with approved catalogue attributes, availability and commercial rules. When evidence is insufficient, the proposed system explains the limitation or falls back safely.',
      },
      {
        question: 'How does LangGraph control the workflow?',
        answer: 'LangGraph models the interaction as explicit states and transitions for intent classification, retrieval, bounded tool use, synthesis and review. That structure makes execution traceable and prevents an agent from skipping required checks.',
      },
      {
        question: 'Why combine semantic and structured retrieval?',
        answer: 'Semantic retrieval handles meaning and discovery; structured queries preserve precision for attributes, availability and rules. Hybrid retrieval keeps the experience conversational without treating generated language as product truth.',
      },
      {
        question: 'How would the system be evaluated and guarded?',
        answer: 'A golden test set and RAGAS-style measures track faithfulness, relevance and retrieval quality. Citations, tool boundaries, traces and low-confidence fallbacks keep responses reviewable and human-led.',
      },
    ],
    references: productDiscoveryReferences,
    ownership: 'Reference architecture · LangGraph orchestration · retrieval design · API contracts · evaluation · guardrails',
  },
}
