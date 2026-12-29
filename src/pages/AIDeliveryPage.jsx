import { useEffect, useState } from 'react'
import { aiDeliveryReferences } from '../data/references.js'
import AITransformation from '../components/AITransformation.jsx'
import ExecutiveSummary from '../components/ExecutiveSummary.jsx'
import { productionAssistant } from '../data/portfolio.js'
import { professionalProfile } from '../data/profile.js'

const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL || 'luisparada364@icloud.com'
const LINKEDIN_PROFILE = 'https://www.linkedin.com/in/luis-angel-parada/'
const SOURCE_REPOSITORY = 'https://github.com/tximpa91/luis-angel-parada-ai-delivery'

const capabilities = [
  {
    number: '01',
    title: 'Governed context',
    detail: 'The right repository knowledge, commands, and permissions reach the right agent.',
  },
  {
    number: '02',
    title: 'Independent validation',
    detail: 'The agent that changes code never approves its own work.',
  },
  {
    number: '03',
    title: 'Controlled deployment',
    detail: 'Every release returns test, security, deployment, and rollback evidence.',
  },
  {
    number: '04',
    title: 'Evidence-based decisions',
    detail: 'Human authority remains explicit at the final decision gate.',
  },
]

const phases = [
  {
    number: '01',
    title: 'Foundation',
    description: 'Connect repositories and declare the delivery contract.',
    outcome: 'One governed cloud workspace with versioned context and approved commands.',
  },
  {
    number: '02',
    title: 'Independent validation',
    description: 'Separate the agent that changes code from the agent that judges it.',
    outcome: 'A repeatable verdict backed by build, test, security, and policy evidence.',
  },
  {
    number: '03',
    title: 'Controlled deployment + QA',
    description: 'Return deployment, test, security, and rollback evidence.',
    outcome: 'A controlled environment proves the change before anyone approves progression.',
  },
  {
    number: '04',
    title: 'Bounded pilot',
    description: 'Measure lead time, first-pass validation, and the number of loops.',
    outcome: 'A small, accountable pilot produces enough evidence to decide what scales.',
  },
]

const challenges = [
  'Scaling beyond pilots',
  'Independent assurance',
  'Cloud delivery controls',
  'AI engineering leadership',
]

const deliveryAnswers = [
  {
    question: 'What is a software factory?',
    answer: 'A software factory is a human-led operating model in which specialist AI agents develop and test software. It separates implementation from independent validation and keeps deployment authority, audit evidence and risk acceptance with accountable people.',
  },
  {
    question: 'How is a software factory different from a traditional SDLC?',
    answer: 'It extends the existing SDLC with governed AI context, generated-change provenance, model and prompt evaluation, independent validation and explicit decision gates. The engineering lifecycle remains; the controls expand for AI-assisted work.',
  },
  {
    question: 'Where does human validation happen?',
    answer: 'People define intent and risk boundaries, approve the plan, review independent validation evidence and authorize release. Agents can execute bounded work, but they do not approve their own output or make the final GO / NO-GO decision.',
  },
  {
    question: 'What delivery evidence does a software factory produce?',
    answer: 'Each change should connect the requirement, implementation, tests, evaluations, security results, reviewer verdict, deployment result and rollback path. That evidence makes speed auditable rather than anecdotal.',
  },
  {
    question: 'How should a company start?',
    answer: 'Start with a bounded pilot, baseline lead time and defect measures, define approved context and permissions, separate implementation from validation, then compare evidence before deciding what should scale.',
  },
]

const proofArtifacts = [
  {
    number: '01',
    title: 'Delivery contract',
    detail: 'Versioned intent, approved context, permissions, acceptance criteria and an accountable human owner.',
    fields: 'Requirement · context · permissions · owner',
  },
  {
    number: '02',
    title: 'Risk classification',
    detail: 'A change-level decision about autonomy, validation depth, escalation and release authority.',
    fields: 'Risk tier · controls · validator · decision gate',
  },
  {
    number: '03',
    title: 'Evidence record',
    detail: 'One trace from requirement through implementation, independent verdict, deployment and rollback proof.',
    fields: 'Tests · evaluation · security · deploy · rollback',
  },
]

function Arrow({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M14 7l5 5-5 5" />
    </svg>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={scrolled ? 'site-header site-header--scrolled' : 'site-header'}>
      <a className="wordmark" href="/" aria-label="Luis Parada, portfolio home">
        Luis Parada
      </a>
      <nav className={open ? 'site-nav site-nav--open' : 'site-nav'} aria-label="Primary navigation">
        <a href="/ai-delivery#transformation" onClick={() => setOpen(false)}>Transformation</a>
        <a href="/ai-delivery#delivery-model" onClick={() => setOpen(false)}>Delivery model</a>
        <a href="/ai-delivery#proof-pack" onClick={() => setOpen(false)}>Delivery records</a>
        <a href="/ai-delivery#answers" onClick={() => setOpen(false)}>Answers</a>
        <a href="/ai-delivery#contact" onClick={() => setOpen(false)}>Contact</a>
      </nav>
      <a className="header-cta" href="/">
        View portfolio
      </a>
      <button
        className="site-menu"
        type="button"
        aria-expanded={open}
        aria-label={open ? 'Close navigation' : 'Open navigation'}
        onClick={() => setOpen((value) => !value)}
      >
        <span />
        <span />
      </button>
    </header>
  )
}

function DeliveryLoop() {
  return (
    <div className="loop-visual" aria-label="Strategy, build, deploy, and measure form one governed delivery loop">
      <div className="loop-stage">
        <svg viewBox="0 -27 720 500" aria-hidden="true">
          <g className="loop-lines">
            <path d="M360 223c-60-84-122-132-184-132-74 0-126 58-126 132s52 132 126 132c62 0 124-48 184-132Z" />
            <path d="M360 223c60-84 122-132 184-132 74 0 126 58 126 132s-52 132-126 132c-62 0-124-48-184-132Z" />
            <path className="loop-line--inner" d="M342 223c-46-62-88-94-138-94-54 0-92 40-92 94s38 94 92 94c50 0 92-32 138-94Z" />
            <path className="loop-line--inner" d="M378 223c46-62 88-94 138-94 54 0 92 40 92 94s-38 94-92 94c-50 0-92-32-138-94Z" />
          </g>
          <g className="loop-nodes">
            <circle cx="162" cy="92" r="7" />
            <circle cx="558" cy="92" r="7" />
            <circle cx="162" cy="354" r="7" />
            <circle cx="558" cy="354" r="7" />
          </g>
          <g className="loop-arrows">
            <path d="M199 94l14 1-8 11Z" />
            <path d="M521 94l-14 1 8 11Z" />
            <path d="M199 352l14-1-8-11Z" />
            <path d="M521 352l-14-1 8-11Z" />
          </g>
        </svg>
        <span className="loop-label loop-label--strategy">Strategy<br />to use cases</span>
        <span className="loop-label loop-label--build">Build<br />with guardrails</span>
        <span className="loop-label loop-label--measure">Measure<br />and improve</span>
        <span className="loop-label loop-label--deploy">Deploy<br />and enable</span>
        <span className="loop-label loop-label--inputs">People<br />Process</span>
        <span className="loop-label loop-label--outputs">AI<br />Outcomes</span>
      </div>
      <p className="loop-result">Sustainable AI impact at scale</p>
    </div>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-copy reveal">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <a href="/">Portfolio</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">AI Engineering Transformation</span>
        </nav>
        <p className="role-line">Head / Director of Engineering · Applied AI Leadership</p>
        <h1>I run an AI software factory. I can lead your engineering transformation.</h1>
        <p className="hero-lede">
          I help engineering organisations turn AI adoption into a dependable way of delivering software. I bring the leadership to change team practices, the technical depth to connect agents with complex platforms, and experience running a governed software factory that supports production releases with human approval.
        </p>
        <div className="article-meta" aria-label="Article details">
          <span>By Luis Parada</span>
          <span>Engineering leadership & transformation</span>
          <time dateTime={professionalProfile.reviewedOn}>Reviewed {professionalProfile.reviewedLabel}</time>
        </div>
        <div className="hero-actions">
          <a className="button button--gold" href="#contact">
            Discuss a role or contract <Arrow />
          </a>
          <a className="text-link" href="#transformation-journey">
            Explore the experience I bring <Arrow />
          </a>
        </div>
      </div>
      <DeliveryLoop />
      <div className="hero-index" aria-hidden="true">
        <span>01</span>
        <span>From ambition to governed delivery</span>
      </div>
    </section>
  )
}

function EvidenceBasis() {
  return (
    <ExecutiveSummary
      id="evidence-basis"
      title="AI transformation, from discovery to delivery."
      dark
      items={[
        ['Engineering challenge', 'Turn individual AI use into a repeatable delivery practice across teams and complex platforms.'],
        ['My leadership decisions', 'Discover useful work, build reusable skills, define MCP context needs and establish specialist agents for backend and platform development.'],
        ['Experience I bring', 'An operating L3 software factory spanning specialist-agent development, testing and independent validation through to production releases with human approval. L4 implementation is underway.'],
        ['What you can hire me to lead', 'AI engineering leadership or a transformation contract connecting team adoption, system context, specialist agents and governed delivery.'],
      ]}
    />
  )
}

function CapabilitySection() {
  return (
    <section className="capability section" id="capability">
      <div className="section-intro reveal">
        <p className="section-number">03 / Operating model</p>
        <h2>AI needs an operating model.</h2>
        <p>
          A useful agent can complete a task. A delivery system must also control context,
          permissions, validation, deployment, QA, and the final decision.
        </p>
      </div>

      <div className="capability-flow" aria-label="Four controls in the AI delivery operating model">
        {capabilities.map((item, index) => (
          <article className="capability-item reveal" key={item.title} style={{ '--delay': `${index * 70}ms` }}>
            <div className="capability-rail">
              <span>{item.number}</span>
              <i aria-hidden="true" />
            </div>
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
          </article>
        ))}
      </div>

      <div className="evidence-line reveal" id="evidence">
        <div>
          <p className="section-number">Evidence</p>
          <h3>Designed for a <em>30-repository</em> engineering landscape</h3>
        </div>
        <p>
          One cloud workspace. Clear role boundaries. Human authority at the decision gate.
        </p>
      </div>
    </section>
  )
}

function DeliveryModel() {
  return (
    <section className="delivery section" id="delivery-model">
      <div className="delivery-heading reveal">
        <p className="section-number">04 / Delivery roadmap</p>
        <h2>A practical path from assisted coding to a <em>software factory.</em></h2>
        <p>
          A focused path to real outcomes, with clear separation of agent execution and human
          judgment at every stage.
        </p>
      </div>
      <InteractiveRoadmap />
      <div className="principle-band">
        <div>
          <p className="section-number">The principle</p>
          <h3>Agents execute. Humans set intent, risk, and the final GO / NO-GO.</h3>
        </div>
        <a className="principle-link" href="#architecture">
          Explore the architecture <Arrow />
        </a>
      </div>
      <Architecture />
    </section>
  )
}

function InteractiveRoadmap() {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = phases[activeIndex]

  return (
    <div className="roadmap-wrap">
      <div className="roadmap-tabs" role="tablist" aria-label="Delivery roadmap phases">
        {phases.map((phase, index) => (
          <button
            className={activeIndex === index ? 'phase phase--active' : 'phase'}
            id={`phase-${index}`}
            key={phase.title}
            type="button"
            role="tab"
            aria-selected={activeIndex === index}
            aria-controls="phase-panel"
            onClick={() => setActiveIndex(index)}
          >
            <span className="phase-number">{phase.number}</span>
            <span className="phase-line" aria-hidden="true"><i /></span>
            <span className="phase-title">{phase.title}</span>
            <span className="phase-description">{phase.description}</span>
          </button>
        ))}
      </div>
      <div
        className="phase-outcome"
        id="phase-panel"
        role="tabpanel"
        aria-labelledby={`phase-${activeIndex}`}
        key={active.title}
      >
        <span>Exit evidence</span>
        <p>{active.outcome}</p>
      </div>
    </div>
  )
}

function Architecture() {
  const steps = [
    'Intent',
    'Classify risk',
    'Approve context',
    'Implement',
    'Validate independently',
    'Deploy + evidence',
    'Human GO / NO-GO',
  ]
  return (
    <div className="architecture reveal" id="architecture">
      <div className="architecture-copy">
        <p className="section-number">Conceptual architecture</p>
        <h3>No agent approves its own output.</h3>
        <p>
          Intent and risk determine the approved context for a bounded implementation role. A
          separate validator returns PASS, FAIL, or ESCALATE with evidence. An accountable person
          keeps the final release decision.
        </p>
      </div>
      <ol className="architecture-flow" aria-label="Conceptual AI delivery architecture">
        {steps.map((step, index) => (
          <li key={step}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <strong>{step}</strong>
            {index < steps.length - 1 && <Arrow />}
          </li>
        ))}
      </ol>
      <div className="verdicts" aria-label="Possible validation verdicts">
        <span className="verdict verdict--pass">PASS</span>
        <span className="verdict">FAIL WITH EVIDENCE</span>
        <span className="verdict">ESCALATE</span>
      </div>
    </div>
  )
}

function AnswersSection() {
  return (
    <section className="answers section" id="answers">
      <div className="answers-heading reveal">
        <p className="section-number">06 / Direct answers</p>
        <h2>Questions an AI delivery leader should be able to answer.</h2>
        <p>Clear definitions make the operating model easier to review, compare and challenge.</p>
      </div>
      <div className="answer-grid">
        {deliveryAnswers.map((item, index) => (
          <article className="answer-card reveal" style={{ '--delay': `${index * 60}ms` }} key={item.question}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <h3>{item.question}</h3>
            <p>{item.answer}</p>
          </article>
        ))}
      </div>
      <div className="answer-resources reveal">
        <div className="answer-references">
          <span>Standards and references</span>
          <nav aria-label="AI delivery references">
            {aiDeliveryReferences.map((reference) => (
              <a href={reference.href} key={reference.href} target="_blank" rel="noreferrer">
                {reference.label} <Arrow />
              </a>
            ))}
          </nav>
        </div>
        <div className="answer-related">
          <span>Related architecture</span>
          <p>See how governed orchestration, hybrid retrieval and evaluation fit together in a product system.</p>
          <a href="/work/applied-ai-product-discovery">
            Open the independent AI product discovery architecture <Arrow />
          </a>
        </div>
      </div>
    </section>
  )
}

function ProofPack() {
  return (
    <section className="proof-pack section" id="proof-pack">
      <div className="proof-pack-heading reveal">
        <p className="section-number">05 / Delivery records</p>
        <h2>Records that make delivery reviewable.</h2>
        <p>The workflow I can establish makes intent, risk and release decisions reviewable. A delivery contract, risk classification and traceable evidence record give engineering, security and business stakeholders a shared basis for deciding what can move forward.</p>
      </div>
      <div className="proof-artifacts">
        {proofArtifacts.map((artifact, index) => (
          <article className="proof-artifact reveal" style={{ '--delay': `${index * 70}ms` }} key={artifact.title}>
            <span>{artifact.number}</span>
            <h3>{artifact.title}</h3>
            <p>{artifact.detail}</p>
            <small>{artifact.fields}</small>
          </article>
        ))}
      </div>
      <div className="proof-source reveal">
        <div><span>Portfolio source</span><p>The public source includes the Docker build, Cloudflare Worker configuration, Terraform and this portfolio. It is not the implementation source for the organisation’s AI delivery automation.</p></div>
        <a href={SOURCE_REPOSITORY} target="_blank" rel="noreferrer">View source repository <Arrow /></a>
      </div>
      <div className="proof-source reveal">
        <div><span>{productionAssistant.title}</span><p>{productionAssistant.detail}</p></div>
      </div>
      <div className="proof-source reveal">
        <div><span>Agents in the cloud</span><p>Alongside the delivery workflow, I have agents running in the cloud for security findings in code, payments health, platform health and security on edge traffic.</p></div>
      </div>
      <div className="proof-source reveal">
        <div><span>Live AI product</span><p>I built and run Career Finder, a free job board with open sign-up that uses Claude for fit estimates and deep research. It is a personal product, separate from the organisation’s software factory.</p></div>
        <a href="https://careers.luisangelparada.com/demo">Try the live demo <Arrow /></a>
      </div>
      <div className="proof-source reveal">
        <div><span>MCP server</span><p>This portfolio has its own public, read-only MCP server, so an AI assistant can look up my experience and cite the page it came from.</p></div>
        <a href="/#ask">Connect your assistant <Arrow /></a>
      </div>
    </section>
  )
}

function ContactSection() {
  const [selected, setSelected] = useState(challenges[0])
  const [status, setStatus] = useState('')
  const outreachText = `I would like to speak with Luis Parada about a leadership role or contract focused on ${selected.toLowerCase()}.`

  const startConversation = async () => {
    if (CONTACT_EMAIL) {
      const subject = encodeURIComponent(`Leadership role or contract: ${selected}`)
      const body = encodeURIComponent(`${outreachText}\n\nCompany:\nRole or contract scope:\nBest time to speak:`)
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`
      return
    }

    try {
      await navigator.clipboard.writeText(outreachText)
      setStatus('Introduction copied. Send it to Luis through the channel where you received this site.')
    } catch {
      setStatus(outreachText)
    }
  }

  return (
    <section className="contact section" id="contact">
      <div className="contact-heading reveal">
        <p className="section-number">07 / Leadership conversation</p>
        <h2>If AI is entering your SDLC, I can lead the <em>system around it.</em></h2>
        <p>Let’s discuss a permanent engineering or Applied AI leadership role, or a contract to lead your transformation. Based in Switzerland, open to remote teams across Europe. Tell me the delivery challenge, platform complexity and team mandate you need someone to own.</p>
      </div>

      <div className="challenge-picker reveal">
        <div className="picker-heading">
          <span>Your leadership priority</span>
          <span>Select the mandate that matters most</span>
        </div>
        <div className="challenge-options" role="radiogroup" aria-label="Your AI delivery challenge">
          {challenges.map((challenge) => (
            <button
              className={selected === challenge ? 'challenge challenge--selected' : 'challenge'}
              key={challenge}
              type="button"
              role="radio"
              aria-checked={selected === challenge}
              onClick={() => {
                setSelected(challenge)
                setStatus('')
              }}
            >
              <span>{challenge}</span>
              <Arrow />
            </button>
          ))}
        </div>
        <div className="contact-actions">
          <button className="button button--gold" type="button" onClick={startConversation}>
            {CONTACT_EMAIL ? 'Discuss a role or contract' : 'Copy an introduction'} <Arrow />
          </button>
          <a className="button button--outline" href="#evidence">
            Review the evidence <Arrow />
          </a>
        </div>
        <p className="contact-status" role="status" aria-live="polite">{status}</p>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer>
      <div>
        <p>Luis Parada | Engineering & Applied AI Leader</p>
        <span>Human-led. Evidence-driven.</span>
      </div>
      <nav aria-label="Footer navigation">
        <a href="/">Portfolio</a>
        <a href="/ai-delivery#capability">Capability</a>
        <a href="/ai-delivery#transformation">Transformation</a>
        <a href="/ai-delivery#answers">Answers</a>
        <a href={LINKEDIN_PROFILE} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href={SOURCE_REPOSITORY} target="_blank" rel="noreferrer">Source</a>
        <a href="/ai-delivery#contact">Contact</a>
      </nav>
    </footer>
  )
}

function AIDeliveryPage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <EvidenceBasis />
        <AITransformation />
        <CapabilitySection />
        <DeliveryModel />
        <ProofPack />
        <AnswersSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}

export default AIDeliveryPage
