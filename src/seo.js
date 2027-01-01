import { aiDeliveryReferences, productDiscoveryReferences } from './data/references.js'
import { professionalProfile } from './data/profile.js'

const SITE_URL = 'https://luisangelparada.com'
const PERSON_ID = `${SITE_URL}/#person`
const WEBSITE_ID = `${SITE_URL}/#website`

const careerFinderApp = {
  '@type': 'WebApplication',
  '@id': 'https://careers.luisangelparada.com/demo#app',
  name: 'Career Finder',
  url: 'https://careers.luisangelparada.com/demo',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  description:
    'A free AI job-search board with open sign-up, built and operated by Luis Parada on Cloudflare Workers and D1. It searches public employer boards for each profile, uses Claude for fit estimates and deep research, and never applies on the user\'s behalf.',
  creator: { '@id': PERSON_ID },
}

const swissCyberMap = {
  '@type': 'WebSite',
  '@id': 'https://swiss-cyber.luisangelparada.com/#website',
  name: 'Swiss Cyber Incident Map',
  url: 'https://swiss-cyber.luisangelparada.com/',
  description: 'A public, source-backed register of confirmed cyberattacks on organisations in Switzerland, built and operated by Luis Parada.',
  creator: { '@id': PERSON_ID },
}

const pqTriage = {
  '@type': 'SoftwareSourceCode',
  '@id': 'https://github.com/tximpa91/pq-triage#code',
  name: 'pq-triage',
  url: 'https://github.com/tximpa91/pq-triage',
  codeRepository: 'https://github.com/tximpa91/pq-triage',
  programmingLanguage: 'Rust',
  license: 'https://opensource.org/license/mit',
  description: 'An open-source command-line tool and agent skill by Luis Parada that sorts post-quantum cryptography findings into change now, plan for later and leave alone.',
  author: { '@id': PERSON_ID },
}

export const routeSeo = {
  '/': {
    title: 'Luis Parada | Head of Engineering & AI | Switzerland',
    description:
      'Platform owner and engineering leader in Switzerland: distributed platforms, global teams and AI transformation. Explore my experience, roles and contracts.',
    shareTitle: 'Luis Parada | Platform Owner & Engineering Leader',
    shareDescription: 'I own platforms, lead engineering teams and turn applied AI into working systems.',
    image: '/assets/luis-parada-social-v2.png',
    imageAlt: 'Luis Parada social card: engineering leadership, complex platforms and AI transformation',
    imageWidth: 1200,
    imageHeight: 630,
    openGraphType: 'website',
    schemaType: 'ProfilePage',
    breadcrumbLabel: 'Portfolio',
    dateModified: professionalProfile.dateModified,
  },
  '/leadership-profile': {
    title: 'Engineering Leadership Roles & Contracts | Luis Parada',
    description:
      'Head, Director and Applied AI leadership for Switzerland and remote Europe. Explore Luis Parada’s team, platform and transformation experience.',
    shareTitle: 'Engineering Leadership | Luis Parada',
    shareDescription: 'Platform owner and engineering leader for distributed platforms, global teams and applied AI transformation.',
    image: '/assets/luis-parada-social-v2.png',
    imageAlt: 'Luis Parada social card: engineering leadership, complex platforms and AI transformation',
    imageWidth: 1200,
    imageHeight: 630,
    openGraphType: 'profile',
    schemaType: 'ProfilePage',
    breadcrumbLabel: 'Leadership Profile',
    dateModified: professionalProfile.dateModified,
  },
  '/card': {
    title: 'Luis Parada | Platform Owner & Engineering Leader',
    description:
      'Contact card for Luis Parada, platform owner and Global Head of Digital Engineering in Switzerland. Save his details or see the platform he owns.',
    shareTitle: 'Luis Parada, platform owner and engineering leader',
    shareDescription: 'I own the shared commerce platform behind three brand launches. Save my contact or explore my work.',
    image: '/assets/luis-parada-social-v2.png',
    imageAlt: 'Luis Parada social card: engineering leadership, complex platforms and AI transformation',
    imageWidth: 1200,
    imageHeight: 630,
    openGraphType: 'profile',
    schemaType: 'ProfilePage',
    breadcrumbLabel: 'Contact Card',
    dateModified: '2026-12-29T07:49:34Z',
    robots: 'noindex, follow',
  },
  '/ai-delivery': {
    title: 'AI Software Factory & Engineering Transformation | Luis Parada',
    description:
      'AI engineering transformation with Luis Parada: specialist agents, MCP context and a software factory supporting production releases with human approval.',
    image: '/assets/ai-delivery-system.png',
    imageAlt: 'Governed software factory and operating model',
    imageWidth: 1536,
    imageHeight: 1024,
    openGraphType: 'article',
    schemaType: 'TechArticle',
    breadcrumbLabel: 'AI Engineering Transformation',
    articleSection: 'Applied AI Engineering',
    keywords: ['AI engineering transformation', 'MCP context', 'specialised development subagents', 'reusable skills', 'AI-SDLC maturity', 'software factory', 'AI software factory'],
    abstract: 'The engineering leadership capability Luis Parada brings to organisational AI transformation, connecting use-case discovery, reusable skills, MCP context and specialised development agents. His operating L3 software factory spans development, testing and independent validation through to production releases with human approval. L4 implementation is underway.',
    backstory: 'A first-hand account by Luis Parada of transformation work with an operating L3 software factory supporting production releases with human approval, and L4 implementation underway. The maturity lens references an AWS conference framework and the public AWS AI-DLC methodology; it is not AWS certification or a claim that the factory runs autonomously.',
    about: ['AI engineering transformation', 'Model Context Protocol', 'Specialised development subagents', 'AI-SDLC maturity', 'AI software factory', 'Human-in-the-loop delivery'],
    citations: aiDeliveryReferences,
    dateModified: professionalProfile.dateModified,
  },
  '/work/commerce-platform': {
    title: 'Multibrand Commerce & Distributed Systems | Luis Parada',
    description:
      'Three brands launched with the same engineering team. Luis Parada’s shared commerce architecture spans distributed services, messaging and workers.',
    image: '/assets/commerce-platform.png',
    imageAlt: 'Global commerce platform engineering case study',
    imageWidth: 1774,
    imageHeight: 887,
    openGraphType: 'article',
    schemaType: 'TechArticle',
    breadcrumbLabel: 'Global Commerce Platform',
    articleSection: 'Platform Engineering',
    keywords: ['multibrand architecture', 'distributed systems', 'Azure Service Bus', 'RQ workers', 'platform engineering', 'engineering leadership'],
    abstract: 'A first-hand engineering leadership case study of three brands launched with the same engineering team, explaining Luis Parada’s shared frontend and backend architecture, asynchronous execution, data ownership and operational responsibilities.',
    backstory: 'A first-hand account of architecture decisions, delivery responsibilities and operational ownership. It describes the platform in general terms and leaves out internal implementation detail.',
    about: ['Multibrand architecture', 'Distributed systems', 'Azure Service Bus', 'Background workers', 'Platform engineering', 'Continuous delivery'],
    dateModified: '2026-12-29T07:49:34Z',
  },
  '/work/applied-ai-product-discovery': {
    title: 'LangGraph & RAG Reference Architecture | Luis Parada',
    description:
      'An independent AI product discovery blueprint by Luis Parada, using LangGraph, RAG, Bedrock and evaluation. Conceptual architecture, not deployed.',
    image: '/assets/applied-ai-discovery.png',
    imageAlt: 'Independent conceptual AI product discovery reference architecture',
    imageWidth: 1774,
    imageHeight: 887,
    openGraphType: 'article',
    schemaType: 'TechArticle',
    breadcrumbLabel: 'AI Product Discovery Architecture',
    articleSection: 'Applied AI Engineering',
    keywords: ['LangGraph', 'AI product discovery', 'hybrid RAG', 'Amazon Bedrock', 'RAGAS', 'FastAPI'],
    abstract: 'An independent conceptual reference architecture showing how conversational product guidance could be grounded in approved catalogue data, evaluation evidence and controlled agent workflows.',
    backstory: 'An original personal reference architecture by Luis Parada. It is supported by public product documentation and has not been commissioned or deployed for an employer or client.',
    about: ['LangGraph', 'Retrieval-augmented generation', 'Amazon Bedrock', 'AI evaluation', 'AI guardrails'],
    citations: productDiscoveryReferences,
    dateModified: '2026-12-22T20:45:35Z',
  },
}

export const notFoundSeo = {
  title: 'Page Not Found | Luis Parada',
  description: 'The requested page could not be found.',
  image: '/assets/luis-parada-social-v2.png',
  imageAlt: 'Luis Parada social card: engineering leadership, complex platforms and AI transformation',
  imageWidth: 1200,
  imageHeight: 630,
  openGraphType: 'website',
  robots: 'noindex, follow',
}

export const indexableRoutes = Object.keys(routeSeo)

export function getSeoForPath(pathname) {
  const seo = routeSeo[pathname]
  if (!seo) return {
    ...notFoundSeo,
    shareTitle: notFoundSeo.title,
    shareDescription: notFoundSeo.description,
    imageUrl: `${SITE_URL}${notFoundSeo.image}`,
  }

  return {
    ...seo,
    canonical: `${SITE_URL}${pathname === '/' ? '/' : pathname}`,
    imageUrl: `${SITE_URL}${seo.image}`,
    shareTitle: seo.shareTitle || seo.title,
    shareDescription: seo.shareDescription || seo.description,
    robots: seo.robots || 'index, follow, max-image-preview:large',
  }
}

export function getStructuredData(pathname) {
  const seo = getSeoForPath(pathname)
  if (!routeSeo[pathname]) return null

  const person = {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: 'Luis Parada',
    alternateName: ['Luis Angel Parada', 'Luis Ángel Parada Rodríguez'],
    url: `${SITE_URL}/`,
    jobTitle: 'Global Head of Digital Engineering',
    // The case studies do not name the employer, in the text or here.
    ...(pathname.startsWith('/work/') ? {} : {
      description: professionalProfile.description,
      worksFor: { '@type': 'Organization', name: 'Breitling', url: 'https://www.breitling.com/' },
    }),
    sameAs: [
      'https://www.linkedin.com/in/luis-angel-parada',
      'https://github.com/tximpa91',
    ],
    knowsAbout: [
      { '@type': 'Thing', name: 'Digital engineering' },
      { '@type': 'Thing', name: 'Applied AI' },
      { '@type': 'Thing', name: 'AI software factory' },
      {
        '@type': 'Thing',
        name: 'LangGraph',
        sameAs: 'https://reference.langchain.com/python/langgraph/overview',
      },
      { '@type': 'Thing', name: 'Global commerce platforms' },
      { '@type': 'Thing', name: 'Cloud architecture' },
      { '@type': 'Thing', name: 'Cloudflare', sameAs: 'https://www.cloudflare.com/' },
    ],
    homeLocation: { '@type': 'Country', name: 'Switzerland' },
    hasOccupation: {
      '@type': 'Occupation',
      name: 'Global Head of Digital Engineering',
      description: 'Engineering leadership across global commerce, digital platforms, applied AI and governed software delivery.',
      skills: 'Engineering leadership, applied AI, platform architecture, cloud architecture, software delivery governance',
    },
    subjectOf: Object.entries(routeSeo)
      .filter(([, routeData]) => routeData.schemaType === 'TechArticle')
      .map(([route, routeData]) => ({
        '@type': routeData.schemaType,
        name: routeData.title,
        url: `${SITE_URL}${route}`,
      })),
  }

  const website = {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: 'Luis Parada',
    description: routeSeo['/'].description,
    publisher: { '@id': PERSON_ID },
    inLanguage: 'en',
  }

  const page = seo.schemaType === 'ProfilePage'
    ? {
        '@type': 'ProfilePage',
        '@id': `${seo.canonical}#profile`,
        url: seo.canonical,
        name: seo.title,
        description: seo.description,
        primaryImageOfPage: seo.imageUrl,
        mainEntity: { '@id': PERSON_ID },
        isPartOf: { '@id': WEBSITE_ID },
        inLanguage: 'en',
        ...(seo.dateModified ? { dateModified: seo.dateModified } : {}),
        publishingPrinciples: `${SITE_URL}/#editorial-standard`,
      }
    : {
        '@type': seo.schemaType,
        '@id': `${seo.canonical}#article`,
        url: seo.canonical,
        mainEntityOfPage: seo.canonical,
        headline: seo.title,
        description: seo.description,
        image: seo.imageUrl,
        author: { '@id': PERSON_ID },
        isPartOf: { '@id': WEBSITE_ID },
        articleSection: seo.articleSection,
        keywords: seo.keywords,
        abstract: seo.abstract,
        backstory: seo.backstory,
        about: seo.about.map((name) => ({ '@type': 'Thing', name })),
        ...(seo.citations?.length ? {
          citation: seo.citations.map((reference) => ({
            '@type': 'CreativeWork',
            name: reference.label,
            url: reference.href,
          })),
        } : {}),
        accountablePerson: { '@id': PERSON_ID },
        proficiencyLevel: 'Professional',
        publishingPrinciples: `${SITE_URL}/#editorial-standard`,
        inLanguage: 'en',
        datePublished: '2026-09-22',
        ...(seo.dateModified ? { dateModified: seo.dateModified } : {}),
      }

  const breadcrumb = pathname === '/' ? null : {
    '@type': 'BreadcrumbList',
    '@id': `${seo.canonical}#breadcrumb`,
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_URL}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: seo.breadcrumbLabel,
        item: seo.canonical,
      },
    ],
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [person, website, page, ...(pathname === '/' ? [careerFinderApp, swissCyberMap, pqTriage] : []), ...(breadcrumb ? [breadcrumb] : [])],
  }
}
