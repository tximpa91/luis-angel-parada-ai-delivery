import { Fragment, useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import AIDeliveryPage from './pages/AIDeliveryPage.jsx'
import ExecutiveSummary from './components/ExecutiveSummary.jsx'
import NativeShell, { CareerList, Icon, isNativeLayout, NATIVE_QUERY, useNativeLayout } from './components/NativeShell.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'
import PlatformDeepDive, { PlatformSectionNav } from './components/PlatformDeepDive.jsx'
import { career, caseStudies, cloudflareWork, leadershipScope, liveProducts, projects, spectrum } from './data/portfolio.js'
import { background, contactCard, engagementOptions, linkedinProfile, mcpServerUrl, professionalProfile } from './data/profile.js'
import { getSeoForPath, getStructuredData, routeSeo } from './seo.js'
import { followTheme } from './theme.js'

const EMAIL = 'luisparada364@icloud.com'
const SOURCE_REPOSITORY = 'https://github.com/tximpa91/luis-angel-parada-ai-delivery'

function Arrow({ diagonal = false }) {
  return (
    <svg className="pf-arrow" viewBox="0 0 24 24" aria-hidden="true">
      {diagonal ? <path d="M6 18 18 6M8 6h10v10" /> : <path d="M4 12h16M14 6l6 6-6 6" />}
    </svg>
  )
}

function usePathname(initialPathname) {
  const [pathname, setPathname] = useState(
    () => initialPathname || (typeof window === 'undefined' ? '/' : window.location.pathname),
  )

  useEffect(() => {
    const update = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', update)
    return () => window.removeEventListener('popstate', update)
  }, [])

  return [pathname, setPathname]
}

function showRoute(to) {
  window.history.pushState({}, '', to)
  flushSync(() => window.dispatchEvent(new PopStateEvent('popstate')))
  const { hash } = new URL(to, window.location.origin)
  if (hash) {
    document.querySelector(hash)?.scrollIntoView({ behavior: 'instant' })
    return
  }
  window.scrollTo({ top: 0, behavior: 'instant' })
  focusPageHeading()
}

// A route change in the page moves no focus, so a screen reader would announce nothing.
function focusPageHeading() {
  const heading = document.querySelector('main h1')
  if (!heading) return
  heading.setAttribute('tabindex', '-1')
  heading.focus({ preventScroll: true })
}

// Mounting replaces the prerendered page, which cancels the browser's own jump to
// a section. Reloads and Back keep the position the browser restores.
function showInitialSection() {
  const [entry] = performance.getEntriesByType('navigation')
  if (entry && entry.type !== 'navigate') return
  document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
}

// On iPhone and iPad, a case study's artwork grows out of its card and shrinks
// back into it. Both images carry the same data-case-art path.
function navigate(to) {
  const target = new URL(to, window.location.origin).pathname
  const casePath = [target, window.location.pathname].find((path) => caseStudies[path]?.platformDetail)
  const artwork = () => document.querySelector(`[data-case-art="${casePath}"]`)
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!casePath || target === window.location.pathname || !artwork() || reduced
    || !document.startViewTransition || !isNativeLayout()) {
    showRoute(to)
    return
  }

  const setName = (name) => { if (artwork()) artwork().style.viewTransitionName = name }
  setName('case-art')
  const transition = document.startViewTransition(() => {
    showRoute(to)
    const carousel = artwork()?.closest('.pf-projects')
    if (carousel) carousel.scrollLeft = artwork().closest('.pf-project').offsetLeft - carousel.offsetLeft - 20
    setName('case-art')
  })
  transition.finished.finally(() => setName(''))
}

function RouteLink({ to, children, className = '', onNavigate, ...props }) {
  if (/^https?:\/\//.test(to)) {
    return (
      <a className={className} href={to} target="_blank" rel="noopener" {...props}>
        {children}
      </a>
    )
  }

  const handleClick = (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || props.target === '_blank') return
    event.preventDefault()
    onNavigate?.()
    navigate(to)
  }

  return (
    <a className={className} href={to} onClick={handleClick} {...props}>
      {children}
    </a>
  )
}

function usePortfolioEffects(pathname) {
  useEffect(() => {
    document.body.classList.toggle('ai-mode', pathname === '/ai-delivery')
    document.body.classList.toggle('portfolio-mode', pathname !== '/ai-delivery')
    return () => document.body.classList.remove('ai-mode', 'portfolio-mode')
  }, [pathname])
}

// Match the browser toolbar and the Home Screen app to the page background.
function useThemeColor(pathname) {
  useEffect(() => {
    const layout = window.matchMedia(NATIVE_QUERY)
    const update = () => {
      const { backgroundColor } = getComputedStyle(document.body)
      document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => { meta.content = backgroundColor })
    }
    update()
    layout.addEventListener('change', update)
    window.addEventListener('themechange', update)
    return () => {
      layout.removeEventListener('change', update)
      window.removeEventListener('themechange', update)
    }
  }, [pathname])
}

function PortfolioHeader({ compact = false }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navItems = [
    ['Work', '/#work'],
    ['Career', '/#career'],
    ['Leadership', '/leadership-profile'],
    ['About', '/#about'],
  ]

  return (
    <header className={`pf-header ${scrolled ? 'pf-header--scrolled' : ''} ${compact ? 'pf-header--compact' : ''}`}>
      <RouteLink className="pf-wordmark" to="/" onNavigate={() => setOpen(false)}>
        <img src="/assets/lap-brand-mark.svg" alt="" width="40" height="40" aria-hidden="true" />
        <span>Luis Parada</span>
      </RouteLink>
      <nav className={open ? 'pf-nav pf-nav--open' : 'pf-nav'} aria-label="Portfolio navigation">
        {navItems.map(([label, href]) => (
          <a href={href} key={label} onClick={() => setOpen(false)}>{label}</a>
        ))}
        <a className="pf-nav-cta" href={`mailto:${EMAIL}`} onClick={() => setOpen(false)}>Let’s talk <Arrow diagonal /></a>
      </nav>
      <div className="pf-header-tools">
        <ThemeToggle />
        <a className="pf-header-cta" href={`mailto:${EMAIL}`}>Let’s talk <Arrow diagonal /></a>
        <button
          className="pf-menu"
          type="button"
          aria-expanded={open}
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}

function BackgroundFacts() {
  return background.map(({ label, lines }) => (
    <div key={label}>
      <dt>{label}</dt>
      <dd>{lines.map((line, index) => <Fragment key={line}>{index > 0 ? <br /> : null}{line}</Fragment>)}</dd>
    </div>
  ))
}

function AskAssistant() {
  const [status, setStatus] = useState('')
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(mcpServerUrl)
      setStatus('Address copied.')
    } catch {
      setStatus('Select the address and copy it.')
    }
  }

  return (
    <div className="pf-ask" id="ask">
      <div>
        <h3>Ask your AI assistant about me</h3>
        <p>Add this address as a custom connector in an assistant that supports MCP, then ask about my experience, platform work or availability.</p>
      </div>
      <div className="pf-ask-address">
        <code>{mcpServerUrl}</code>
        <button type="button" onClick={copy}>Copy address</button>
        <span role="status" aria-live="polite">{status}</span>
      </div>
    </div>
  )
}

function PortfolioHome() {
  const native = useNativeLayout()

  return (
    <div className="pf-shell pf-native">
      <PortfolioHeader />
      <NativeShell path="/" email={EMAIL} linkedin={linkedinProfile} Link={RouteLink} />
      <main>
        <section className="pf-hero" id="top">
          <div className="pf-hero-copy">
            <p className="pf-kicker">Platform owner and engineering leader</p>
            <h1>I own platforms, lead engineering teams and turn applied AI into working systems.</h1>
            <p className="pf-lede">
              {professionalProfile.introduction}
            </p>
            <div className="pf-actions">
              <a className="pf-button pf-button--primary" href="#work">Explore selected work <Arrow /></a>
              <RouteLink className="pf-text-link" to="/leadership-profile#opportunities">Roles & contracts <Arrow /></RouteLink>
            </div>
          </div>
          <div className="pf-hero-art" aria-hidden="true">
            <span className="pf-orbit pf-orbit--one" />
            <span className="pf-orbit pf-orbit--two" />
            <picture>
              {/* The iPhone and iPad layout hides this artwork, so give it an empty image instead of a download. */}
              <source media={NATIVE_QUERY} srcSet="data:image/gif;base64,R0lGODlhAQABAAAAACw=" />
              <img
                src="/assets/portfolio-systems.webp"
                alt=""
                width="1672"
                height="941"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </picture>
          </div>
        </section>

        <section className="pf-section pf-work" id="work">
          <div className="pf-section-heading">
            <div>
              <p className="pf-eyebrow">Selected work</p>
              <h2>Systems that make<br />ambition operational.</h2>
            </div>
          </div>
          <div className="pf-projects">
            {projects.map((project, index) => {
              // The first two projects get a wide row, and so does a last one left without a partner.
              const wide = index < 2 || (index === projects.length - 1 && index % 2 === 0)
              const media = `pf-project-media${project.screenshot ? ' pf-project-media--shot' : ''}${project.trim ? ' pf-project-media--trim' : ''}`
              return (
                <article className={`pf-project pf-project--${project.tone}${wide ? '' : ' pf-project--pair'}`} key={project.title}>
                  <div className="pf-project-copy">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    {/* The one link of the card: CSS stretches it over the whole card. */}
                    <RouteLink
                      className="pf-project-link"
                      to={project.link}
                      aria-label={`${project.cta}: ${project.title}${project.external ? ' (opens in a new tab)' : ''}`}
                    >
                      {project.cta} <Arrow diagonal={Boolean(project.external)} />
                    </RouteLink>
                  </div>
                  <div className={media}>
                    <img
                      src={project.image}
                      data-case-art={project.link}
                      alt=""
                      width={project.imageWidth}
                      height={project.imageHeight}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <section className="pf-section pf-career" id="career">
          <div className="pf-section-heading">
            <div>
              <p className="pf-eyebrow">Leadership and career</p>
              <h2>Manager of managers.<br />Operator of systems.</h2>
            </div>
            <div>
              <p>I connect organisation design, platform architecture and delivery economics, then stay accountable when the system is under pressure.</p>
              <RouteLink className="pf-text-link" to="/leadership-profile">Read the full profile <Arrow /></RouteLink>
            </div>
          </div>
          <div className="pf-leadership-grid">
            {leadershipScope.map((item) => (
              <article key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
          {native ? <CareerList /> : <ol className="pf-roles">
            {career.map((entry) => (
              <li key={`${entry.date}-${entry.role}`}>
                <span>{entry.date}</span>
                <h3>{entry.role}</h3>
                <p>{entry.company.replaceAll(' · ', ', ')}</p>
              </li>
            ))}
          </ol>}
        </section>

        <section className="pf-section pf-about" id="about">
          <div className="pf-about-lead">
            <p className="pf-eyebrow">About</p>
            <h2>Technology is the medium. Better systems are the work.</h2>
          </div>
          <div className="pf-about-copy">
            <p>I stay close to the system. I lead through clear operating models, technical depth and evidence, so teams can move faster without losing control.</p>
            <dl>
              <BackgroundFacts />
            </dl>
            <p className="pf-editorial-standard" id="editorial-standard">
              <strong>About the work.</strong> Case studies explain my responsibilities and decisions.
              Independent reference architectures are labelled separately; internal employer and client details stay private.
            </p>
          </div>
          <div className="pf-spectrum">
            <p className="pf-spectrum-title">Technical spectrum</p>
            {spectrum.map((item) => (
              <div key={item.title}><h3>{item.title}</h3><p>{item.detail}</p></div>
            ))}
          </div>
          <AskAssistant />
        </section>

        <section className="pf-contact" id="contact">
          <p className="pf-eyebrow">Contact</p>
          <div>
            <h2>Need a leader for complex platforms and AI transformation?</h2>
            <p>Let’s discuss a permanent leadership role or a contract to lead platform strategy, engineering delivery or AI transformation. {professionalProfile.region}</p>
            <a className="pf-button pf-button--light" href={`mailto:${EMAIL}?subject=Engineering%20leadership%20role%20or%20contract`}>Discuss a role or contract <Arrow diagonal /></a>
            <RouteLink className="pf-text-link pf-contact-opportunities" to="/leadership-profile#opportunities">Explore roles and contract mandates <Arrow /></RouteLink>
          </div>
          <nav aria-label="Contact links">
            <a href={linkedinProfile} target="_blank" rel="noopener noreferrer">LinkedIn <Arrow diagonal /></a>
            <a href={SOURCE_REPOSITORY} target="_blank" rel="noreferrer">View source <Arrow diagonal /></a>
            <a href={`mailto:${EMAIL}`}>Email <Arrow diagonal /></a>
          </nav>
        </section>
      </main>
      <PortfolioFooter />
    </div>
  )
}

function CaseStudyPage({ study, path }) {
  // Prototype scope: only the platform case study uses the iPhone and iPad layout.
  const native = Boolean(study.platformDetail)
  return (
    <div className={`pf-shell pf-case-shell${native ? ' pf-native' : ''}`}>
      <PortfolioHeader compact />
      {native ? <NativeShell study={study} path={path} email={EMAIL} linkedin={linkedinProfile} Link={RouteLink} /> : null}
      <main>
        <section className="pf-case-hero" id="top">
          <nav className="pf-breadcrumb" aria-label="Breadcrumb">
            <RouteLink to="/">Home</RouteLink>
            <span aria-hidden="true">/</span>
            <RouteLink to="/#work">Selected work</RouteLink>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{study.breadcrumbLabel}</span>
          </nav>
          <div className="pf-case-heading">
            <div>
              <p className="pf-eyebrow">{study.number}</p>
              <h1>{study.title}</h1>
            </div>
            <p>{study.intro}</p>
          </div>
          <div className="pf-article-meta" aria-label="Article details">
            <p><span>Author</span><strong>Luis Parada</strong></p>
            <p><span>Status</span><strong>{study.status}</strong></p>
            <p><span>Last reviewed</span><strong><time dateTime={professionalProfile.reviewedOn}>{professionalProfile.reviewedLabel}</time></strong></p>
          </div>
          <aside className="pf-editorial-note" id="evidence-basis">
            <span>Evidence basis</span>
            <p>{study.editorialBasis}</p>
          </aside>
          <ExecutiveSummary id="case-summary" title={study.summaryTitle} items={study.summary} />
          {study.platformDetail ? <PlatformSectionNav /> : null}
          <div className="pf-case-art">
            <img
              src={study.image}
              data-case-art={path}
              alt={study.imageAlt}
              width={study.imageWidth}
              height={study.imageHeight}
            />
          </div>
        </section>
        <section className="pf-case-facts" aria-label="Project facts">
          {study.facts.map((fact) => <div key={fact.label}><strong>{fact.value}</strong><span>{fact.label}</span></div>)}
        </section>
        {study.roleSummary && (
          <section className="pf-role-summary" aria-labelledby="role-summary-title">
            <p className="pf-eyebrow">My role</p>
            <h2 id="role-summary-title">{study.roleSummary}</h2>
          </section>
        )}
        {study.platformDetail ? <PlatformDeepDive /> : null}
        {study.decisions && (
          <section className="pf-decisions" aria-labelledby="key-decisions-title">
            <div className="pf-decisions-heading">
              <p className="pf-eyebrow">Key decisions</p>
              <h2 id="key-decisions-title">What I chose and why it mattered.</h2>
            </div>
            <div className="pf-decisions-grid">
              {study.decisions.map((decision, index) => (
                <article key={decision.title}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <h3>{decision.title}</h3>
                  <p>{decision.detail}</p>
                </article>
              ))}
            </div>
          </section>
        )}
        <section className="pf-case-chapters">
          {study.chapters.map((chapter, index) => (
            <article key={chapter.label}>
              <span>{String(index + 1).padStart(2, '0')} / {chapter.label}</span>
              <h2>{chapter.title}</h2>
              <p>{chapter.copy}</p>
            </article>
          ))}
        </section>
        {study.flow && (
          <section className="pf-reference-flow" aria-labelledby="reference-flow-title">
            <p className="pf-eyebrow">Text architecture</p>
            <h2 id="reference-flow-title">How a grounded answer moves through the system.</h2>
            <ol>
              {study.flow.map((step, index) => (
                <li key={step}><span>{String(index + 1).padStart(2, '0')}</span><strong>{step}</strong></li>
              ))}
            </ol>
          </section>
        )}
        {study.questions && (
          <section className="pf-answer-section" aria-labelledby="technical-answers-title">
            <div className="pf-answer-heading">
              <p className="pf-eyebrow">Technical answers</p>
              <h2 id="technical-answers-title">The architecture, in plain language.</h2>
            </div>
            <div className="pf-answer-grid">
              {study.questions.map((item) => (
                <article key={item.question}>
                  <h3>{item.question}</h3>
                  <p>{item.answer}</p>
                </article>
              ))}
            </div>
            <div className="pf-references">
              <p>Primary technical references</p>
              <div>
                {study.references.map((reference) => (
                  <a href={reference.href} key={reference.href} target="_blank" rel="noreferrer">
                    {reference.label} <Arrow diagonal />
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}
        <section className="pf-ownership">
          <p className="pf-eyebrow">My scope</p>
          <h2>{study.ownership}</h2>
        </section>
        <section className="pf-next">
          <div><p className="pf-eyebrow">Continue</p><h2>See how I can lead AI engineering transformation.</h2></div>
          <RouteLink className="pf-button pf-button--primary" to="/ai-delivery">Explore AI transformation <Arrow /></RouteLink>
        </section>
      </main>
      <PortfolioFooter />
    </div>
  )
}

function LeadershipProfile() {
  const scope = [
    ['Organisation', '26 people, five managers, six countries'],
    ['Platform scope', 'Three live brands, 40 transactional markets'],
    ['System ownership', 'Services, integrations, queues and workers'],
    ['Operating remit', 'Architecture, delivery and reliability'],
  ]
  const remit = [
    {
      title: 'Lead the engineering organisation',
      detail: 'Connect the roadmap to team responsibilities, hiring, coaching and delivery decisions. I bring manager-of-managers experience across backend, frontend, DevOps, QA and delivery.',
      link: '#profile-experience-title',
      cta: 'Explore my leadership experience',
    },
    {
      title: 'Own complex distributed platforms',
      detail: 'Set architecture direction across frontend, backend, integrations, queues and workers, and stay accountable for reliability. I chose the shared frontend and backend architecture behind three brand launches with the same engineering team.',
      link: '/work/commerce-platform',
      cta: 'Explore my platform decisions',
    },
    {
      title: 'Lead AI engineering transformation',
      detail: 'I run an L3 software factory that supports production releases with human approval. I connect use-case discovery, reusable skills, MCP context, specialist development agents and team adoption to establish a repeatable engineering practice.',
      link: '/ai-delivery#transformation',
      cta: 'Explore my transformation approach',
    },
    {
      title: 'Connect technology and business decisions',
      detail: 'Bring architecture, operational risk and delivery capacity into roadmap, vendor and investment choices. My remit includes contract negotiation, vendor and hiring budgets, incident leadership and FinOps.',
      link: '#profile-experience-title',
      cta: 'Review my career and responsibilities',
    },
  ]

  return (
    <div className="pf-shell pf-native pf-profile-shell">
      <PortfolioHeader compact />
      <NativeShell page={{ title: 'Leadership profile' }} path="/leadership-profile" email={EMAIL} linkedin={linkedinProfile} Link={RouteLink} />
      <main>
        <section className="pf-profile-hero" id="top">
          <nav className="pf-breadcrumb" aria-label="Breadcrumb">
            <RouteLink to="/">Home</RouteLink><span aria-hidden="true">/</span><span aria-current="page">Leadership profile</span>
          </nav>
          <div className="pf-profile-heading">
            <div>
              <p className="pf-eyebrow">Head and Director of Engineering roles and contracts</p>
              <h1>Platform owner and engineering leader for complex systems and AI transformation.</h1>
            </div>
            <div>
              <p>As Global Head of Digital Engineering at Breitling, I own the shared commerce platform behind the Breitling, Gallet and Universal Genève launches and lead a 26-person organisation across six countries from Switzerland. I also run a software factory, in which specialist AI agents develop and test and people approve production releases.</p>
              <div className="pf-profile-actions">
                <a className="pf-button pf-button--primary" href={`mailto:${EMAIL}?subject=Engineering%20leadership%20role%20or%20contract`}>Discuss a role or contract <Arrow diagonal /></a>
                <a className="pf-button" href={linkedinProfile} target="_blank" rel="noopener noreferrer">View LinkedIn profile <Arrow diagonal /></a>
              </div>
            </div>
          </div>
        </section>

        <section className="pf-profile-impact" aria-label="Leadership scope">
          {scope.map(([label, value]) => (
            <article key={label}><span>{label}</span><strong>{value}</strong></article>
          ))}
        </section>

        <section className="pf-profile-section pf-engagement-options" id="opportunities" aria-labelledby="opportunities-title">
          <div className="pf-profile-section-heading">
            <p className="pf-eyebrow">Roles & contracts</p>
            <h2 id="opportunities-title">Engineering leadership for your next stage.</h2>
          </div>
          <div className="pf-engagement-grid">
            {engagementOptions.map((option) => (
              <article key={option.title}>
                <h3>{option.title}</h3>
                <p>{option.detail}</p>
                <a className="pf-text-link" href={`mailto:${EMAIL}?subject=${encodeURIComponent(option.subject)}`}>{option.action} <Arrow diagonal /></a>
              </article>
            ))}
          </div>
          <p className="pf-engagement-region">{professionalProfile.region}</p>
        </section>

        <section className="pf-profile-section">
          <div className="pf-profile-section-heading">
            <p className="pf-eyebrow">What you can hire me to lead</p>
            <h2>Teams, platforms and transformation. One accountable leader.</h2>
          </div>
          <div className="pf-profile-remit">
            {remit.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3><p>{item.detail}</p>
                <RouteLink className="pf-text-link" to={item.link}>{item.cta} <Arrow /></RouteLink>
              </article>
            ))}
          </div>
        </section>

        <section className="pf-profile-section pf-profile-building" id="building" aria-labelledby="building-title">
          <div className="pf-profile-section-heading">
            <p className="pf-eyebrow">Technical depth</p>
            <h2 id="building-title">Still building, from the edge to AI products.</h2>
          </div>
          <div className="pf-profile-remit">
            <article className="pf-cloudflare">
              <div>
                <h3>{cloudflareWork.title}</h3><p>{cloudflareWork.detail}</p>
                <RouteLink className="pf-text-link" to={cloudflareWork.link}>{cloudflareWork.cta} <Arrow /></RouteLink>
                <div className="pf-talk">
                  <p>{cloudflareWork.talk.event}</p>
                  <strong>{cloudflareWork.talk.title}</strong>
                  <RouteLink className="pf-text-link" to={cloudflareWork.talk.link}>{cloudflareWork.talk.cta} <Arrow diagonal /></RouteLink>
                </div>
              </div>
              <dl>
                {cloudflareWork.products.map(({ label, detail }) => (
                  <div key={label}><dt>{label}</dt><dd>{detail}</dd></div>
                ))}
              </dl>
            </article>
            {liveProducts.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3><p>{item.detail}</p>
                <RouteLink className="pf-text-link" to={item.link}>{item.cta} <Arrow /></RouteLink>
              </article>
            ))}
          </div>
        </section>

        <section className="pf-profile-section pf-profile-experience" aria-labelledby="profile-experience-title">
          <div className="pf-profile-section-heading">
            <p className="pf-eyebrow">Experience</p>
            <h2 id="profile-experience-title">From <span className="pf-nowrap">hands-on</span> engineering to global leadership.</h2>
          </div>
          <ol>
            {career.map((entry) => (
              <li key={`${entry.date}-${entry.role}`}>
                <span>{entry.date}</span>
                <div>
                  <h3>{entry.role}</h3><strong>{entry.company}</strong><p>{entry.detail}</p>
                  {entry.brands ? (
                    <p className="pf-brand-links">Brands on the platform: {entry.brands.map(({ name, link }, index) => (
                      <Fragment key={name}>{index > 0 ? ', ' : null}<a href={link} target="_blank" rel="noopener noreferrer">{name}</a></Fragment>
                    ))}</p>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="pf-profile-close">
          <div>
            <p className="pf-eyebrow">Roles & contracts</p>
            <h2>Let’s discuss the engineering challenge you need me to own.</h2>
          </div>
          <dl>
            <BackgroundFacts />
            <div><dt>Opportunities</dt><dd>Head or Director of Engineering, VP Engineering, CTO-level mandates and applied AI leadership. Permanent roles or contracts.</dd></div>
          </dl>
          <a className="pf-button pf-button--light" href={`mailto:${EMAIL}?subject=Engineering%20leadership%20role%20or%20contract`}>Discuss a role or contract <Arrow diagonal /></a>
        </section>
      </main>
      <PortfolioFooter />
    </div>
  )
}

function ContactCardPage() {
  return (
    <div className="pf-shell pf-native pf-card-shell">
      <PortfolioHeader compact />
      <NativeShell page={{ title: 'Luis Parada' }} path="/card" email={EMAIL} linkedin={linkedinProfile} Link={RouteLink} />
      <main id="top" className="pf-card-main">
        <section className="pf-card" aria-labelledby="card-name">
          <div className="pf-card-intro">
            <h1 id="card-name">Luis Parada</h1>
            <p className="pf-card-position">{contactCard.position}</p>
            <p className="pf-card-title">{contactCard.title}</p>
            <p className="pf-card-summary">{contactCard.summary}</p>
            <div className="pf-card-actions">
              <a className="pf-button pf-button--primary" href="/luis-angel-parada.vcf" download="Luis-Parada.vcf">Save my contact</a>
              <a className="pf-button pf-card-secondary" href={`mailto:${EMAIL}?subject=Great%20to%20meet%20you`}>Email</a>
              <a className="pf-button pf-card-secondary" href={linkedinProfile} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </div>
          </div>

          <ol className="pf-stack" aria-label="What I own, from the markets served down to the team behind it">
            {contactCard.layers.map((layer) => (
              <li className={`pf-stack-layer pf-stack-layer--${layer.id}`} key={layer.id}>
                <strong>{layer.label}</strong>
                <span>{layer.detail}</span>
              </li>
            ))}
          </ol>

          <nav className="pf-card-links" aria-label="Explore Luis Parada's work and profile">
            {contactCard.links.map((link) => (
              <RouteLink to={link.to} className="pf-card-link" key={link.to}>
                <span><strong>{link.label}</strong><small>{link.detail}</small></span><Icon name="chevron" />
              </RouteLink>
            ))}
          </nav>
        </section>
      </main>
      <PortfolioFooter />
    </div>
  )
}

function PortfolioFooter() {
  return (
    <footer className="pf-footer">
      <div><strong>Luis Parada</strong><span>Switzerland</span></div>
      <p>Human-led. Evidence-driven.</p>
      <a className="pf-back-top" href="#top">Back to top ↑</a>
    </footer>
  )
}

function NotFound() {
  return (
    <div className="pf-shell">
      <PortfolioHeader compact />
      <main className="pf-not-found"><p className="pf-eyebrow">404</p><h1>This route is still being engineered.</h1><RouteLink className="pf-button pf-button--primary" to="/">Return home <Arrow /></RouteLink></main>
    </div>
  )
}

function App({ initialPathname }) {
  const [pathname] = usePathname(initialPathname)
  usePortfolioEffects(pathname)
  useThemeColor(pathname)
  useEffect(followTheme, [])
  useEffect(showInitialSection, [])

  useEffect(() => {
    const seo = getSeoForPath(pathname)
    const setMeta = (attribute, key, value) => {
      let element = document.querySelector(`meta[${attribute}="${key}"]`)
      if (!element) {
        element = document.createElement('meta')
        element.setAttribute(attribute, key)
        document.head.append(element)
      }
      element.setAttribute('content', value)
    }

    document.title = seo.title
    setMeta('name', 'description', seo.description)
    setMeta('name', 'robots', seo.robots)
    setMeta('property', 'og:type', seo.openGraphType)
    setMeta('property', 'og:title', seo.shareTitle)
    setMeta('property', 'og:description', seo.shareDescription)
    setMeta('property', 'og:image', seo.imageUrl || `https://luisangelparada.com${seo.image}`)
    setMeta('property', 'og:image:alt', seo.imageAlt)
    setMeta('property', 'og:image:type', 'image/png')
    setMeta('property', 'og:image:width', String(seo.imageWidth))
    setMeta('property', 'og:image:height', String(seo.imageHeight))
    setMeta('name', 'twitter:title', seo.shareTitle)
    setMeta('name', 'twitter:description', seo.shareDescription)
    setMeta('name', 'twitter:image', seo.imageUrl || `https://luisangelparada.com${seo.image}`)
    setMeta('name', 'twitter:image:alt', seo.imageAlt)

    let canonical = document.querySelector('link[rel="canonical"]')
    if (seo.canonical) {
      if (!canonical) {
        canonical = document.createElement('link')
        canonical.setAttribute('rel', 'canonical')
        document.head.append(canonical)
      }
      canonical.setAttribute('href', seo.canonical)
      setMeta('property', 'og:url', seo.canonical)
    } else {
      canonical?.remove()
      document.querySelector('meta[property="og:url"]')?.remove()
    }

    const structuredData = getStructuredData(pathname)
    let jsonLd = document.querySelector('#seo-jsonld')
    if (structuredData) {
      if (!jsonLd) {
        jsonLd = document.createElement('script')
        jsonLd.id = 'seo-jsonld'
        jsonLd.type = 'application/ld+json'
        document.head.append(jsonLd)
      }
      jsonLd.textContent = JSON.stringify(structuredData)
    } else {
      jsonLd?.remove()
    }
  }, [pathname])

  if (pathname === '/ai-delivery') return <AIDeliveryPage />
  if (pathname === '/leadership-profile') return <LeadershipProfile />
  if (pathname === '/card') return <ContactCardPage />
  if (pathname === '/') return <PortfolioHome />
  if (routeSeo[pathname] && caseStudies[pathname]) return <CaseStudyPage study={caseStudies[pathname]} path={pathname} />
  return <NotFound />
}

export default App
