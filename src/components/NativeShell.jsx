import { useEffect, useRef, useState } from 'react'
import { career, projects } from '../data/portfolio.js'
import ThemeToggle from './ThemeToggle.jsx'

// Keep in step with the media query that wraps native.css.
export const NATIVE_QUERY = '(max-width: 1180px), (max-width: 1400px) and (pointer: coarse)'

export function isNativeLayout() {
  return typeof window !== 'undefined' && window.matchMedia(NATIVE_QUERY).matches
}

export function useNativeLayout() {
  const [native, setNative] = useState(isNativeLayout)
  useEffect(() => {
    const query = window.matchMedia(NATIVE_QUERY)
    const update = () => setNative(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  return native
}

const ICONS = {
  home: <path d="M4 11.2 12 4.5l8 6.7V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z" />,
  work: <><rect x="3.5" y="9" width="17" height="11" rx="2" /><path d="M5.5 6.2h13M7.5 3.5h9" /></>,
  career: <><rect x="3.5" y="7.5" width="17" height="12" rx="2" /><path d="M9 7.5V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v1.5M3.5 12.5h17" /></>,
  about: <><circle cx="12" cy="8.2" r="3.7" /><path d="M4.8 20c.6-3.7 3.4-5.7 7.2-5.7s6.6 2 7.2 5.7" /></>,
  contact: <><rect x="3.5" y="5.5" width="17" height="13" rx="2" /><path d="m4.5 7.5 7.5 6 7.5-6" /></>,
  leadership: <><circle cx="12" cy="5.8" r="2.3" /><circle cx="5.8" cy="17.7" r="2.3" /><circle cx="18.2" cy="17.7" r="2.3" /><path d="M12 8.1v4.4M5.8 15.4v-2.9h12.4v2.9" /></>,
  back: <path d="m14.5 5-7 7 7 7" />,
  chevron: <path d="m9.5 6 6 6-6 6" />,
}

export function Icon({ name }) {
  return <svg className={`nt-icon nt-icon--${name}`} viewBox="0 0 24 24" aria-hidden="true">{ICONS[name]}</svg>
}

const SECTIONS = [
  { id: 'top', label: 'Home', icon: 'home' },
  { id: 'work', label: 'Work', icon: 'work' },
  { id: 'career', label: 'Career', icon: 'career' },
  { id: 'about', label: 'About', icon: 'about' },
]

function useCurrentSection(enabled) {
  const [current, setCurrent] = useState('top')
  useEffect(() => {
    if (!enabled) return undefined
    let frame = 0
    const measure = () => {
      frame = 0
      const line = window.innerHeight * 0.35
      const passed = SECTIONS.filter(({ id }) => {
        // Leadership scope sits above the roles and belongs with them.
        const element = id === 'career' ? document.querySelector('.pf-leadership') : document.getElementById(id)
        return element && element.getBoundingClientRect().top <= line
      })
      setCurrent(passed.at(-1)?.id || 'top')
    }
    const onScroll = () => { frame ||= requestAnimationFrame(measure) }
    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [enabled])
  return current
}

function useTitleVisible() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const heading = document.querySelector('main h1')
    if (!heading || !('IntersectionObserver' in window)) return undefined
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 60),
      { rootMargin: '-52px 0px 0px' },
    )
    observer.observe(heading)
    return () => observer.disconnect()
  }, [])
  return visible
}

// iPhone Safari colours the area behind its toolbar from the tab bar, and only
// reads it again when the bar is laid out afresh.
function useToolbarColor(navRef) {
  useEffect(() => {
    const redraw = () => {
      const nav = navRef.current
      if (!nav) return
      nav.style.display = 'none'
      requestAnimationFrame(() => requestAnimationFrame(() => { nav.style.display = '' }))
    }
    window.addEventListener('themechange', redraw)
    return () => window.removeEventListener('themechange', redraw)
  }, [navRef])
}

function ContactSheet({ sheetRef, email, linkedin, Link }) {
  const drag = useRef(null)
  const close = () => sheetRef.current?.close()

  const onPointerDown = (event) => {
    if (event.target.closest('button')) return
    drag.current = { y: event.clientY, distance: 0 }
    event.currentTarget.setPointerCapture(event.pointerId)
    sheetRef.current.style.transition = 'none'
  }
  const onPointerMove = (event) => {
    if (!drag.current) return
    drag.current.distance = Math.max(0, event.clientY - drag.current.y)
    sheetRef.current.style.transform = `translateY(${drag.current.distance}px)`
  }
  const onPointerEnd = () => {
    if (!drag.current) return
    const { distance } = drag.current
    drag.current = null
    sheetRef.current.style.transition = ''
    sheetRef.current.style.transform = ''
    if (distance > 90) close()
  }

  return (
    <dialog
      className="nt-sheet"
      ref={sheetRef}
      aria-labelledby="contact-sheet-title"
      onClick={(event) => { if (event.target === event.currentTarget) close() }}
    >
      <div className="nt-sheet-body">
        <div
          className="nt-sheet-bar"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd}
        >
          {/* Focusable, so the dialog starts here and Safari draws no ring on Done. */}
          <h2 id="contact-sheet-title" tabIndex={-1}>Contact</h2>
          <button type="button" onClick={close}>Done</button>
        </div>
        <p>I’m open to permanent leadership roles and contracts in Switzerland and remote across Europe.</p>
        <ul className="nt-group">
          <li><a className="nt-row" href={`mailto:${email}?subject=Engineering%20leadership%20role%20or%20contract`}><span>Email<small>{email}</small></span><Icon name="chevron" /></a></li>
          <li><a className="nt-row" href={linkedin} target="_blank" rel="noopener noreferrer"><span>LinkedIn</span><Icon name="chevron" /></a></li>
          <li><a className="nt-row" href="/luis-angel-parada.vcf" download="Luis-Parada.vcf"><span>Save to contacts</span><Icon name="chevron" /></a></li>
          <li><Link className="nt-row" to="/leadership-profile#opportunities" onNavigate={close}><span>Roles and contracts</span><Icon name="chevron" /></Link></li>
        </ul>
      </div>
    </dialog>
  )
}

// One navigation, two shapes: a tab bar on iPhone and a sidebar on iPad.
// Pages other than the homepage pass a back link and a title.
export default function NativeShell({ study, page, path, email, linkedin, Link }) {
  const inner = Boolean(study || page)
  const section = useCurrentSection(!inner)
  const titleVisible = useTitleVisible()
  const sheetRef = useRef(null)
  const navRef = useRef(null)
  useToolbarColor(navRef)
  const current = study ? 'work' : page ? null : section
  const title = study?.breadcrumbLabel || page?.title || SECTIONS.find(({ id }) => id === current).label
  const barTitle = current === 'top' ? 'Luis Parada' : title

  const goTop = (event) => {
    if (inner) return
    event.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
    window.history.replaceState({}, '', '/')
  }

  return (
    <>
      <header className={`nt-bar${titleVisible ? ' nt-bar--titled' : ''}`}>
        {inner
          ? <Link className="nt-back" to={study ? '/#work' : '/'}><Icon name="back" />{study ? 'Work' : 'Home'}</Link>
          : <a className="nt-mark" href="/" onClick={goTop} aria-label="Luis Parada, back to top"><img src="/assets/lap-brand-mark.svg" alt="" width="34" height="34" /></a>}
        <span className="nt-bar-title" aria-hidden="true">{barTitle}</span>
        <ThemeToggle />
      </header>

      <nav className="nt-nav" aria-label="Main" ref={navRef}>
        <a className="nt-nav-brand" href="/" onClick={goTop}>
          <img src="/assets/lap-brand-mark.svg" alt="" width="36" height="36" />Luis Parada
        </a>
        <ul>
          {SECTIONS.map(({ id, label, icon }) => {
            const selected = current === id && !(study && id === 'work')
            const content = <><Icon name={icon} /><span>{label}</span></>
            const props = {
              className: `nt-tab${current === id ? ' nt-tab--current' : ''}`,
              'aria-current': selected ? 'true' : undefined,
            }
            return (
              <li key={id}>
                {id === 'top' && !inner
                  ? <a {...props} href="/" onClick={goTop}>{content}</a>
                  : inner
                    ? <Link {...props} to={id === 'top' ? '/' : `/#${id}`}>{content}</Link>
                    : <a {...props} href={`#${id}`}>{content}</a>}
                {id === 'work' && (
                  <ul className="nt-nav-cases">
                    {projects.map((project) => (
                      <li key={project.link}>
                        <Link to={project.link} aria-current={project.link === path ? 'page' : undefined}>{project.title.split(':')[0]}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            )
          })}
          <li className="nt-nav-wide"><Link className={`nt-tab${path === '/leadership-profile' ? ' nt-tab--current' : ''}`} aria-current={path === '/leadership-profile' ? 'page' : undefined} to="/leadership-profile"><Icon name="leadership" /><span>Leadership profile</span></Link></li>
          <li className="nt-nav-contact">
            <button className="nt-tab nt-tab--contact" type="button" onClick={() => sheetRef.current?.showModal()}>
              <Icon name="contact" /><span>Contact</span>
            </button>
          </li>
        </ul>
      </nav>
      <ContactSheet sheetRef={sheetRef} email={email} linkedin={linkedin} Link={Link} />
    </>
  )
}

export function CareerList() {
  const [open, setOpen] = useState(0)
  return (
    <ol className="nt-group nt-career">
      {career.map((entry, index) => {
        const expanded = open === index
        return (
          <li key={`${entry.date}-${entry.role}`}>
            <h3>
              <button className="nt-row" type="button" aria-expanded={expanded} aria-controls={`career-${index}`} onClick={() => setOpen(expanded ? -1 : index)}>
                <span>{entry.role}<small>{entry.company.replaceAll(' · ', ', ')}</small><small>{entry.date}</small></span>
                <Icon name="chevron" />
              </button>
            </h3>
            <div className="nt-disclosure" id={`career-${index}`} inert={!expanded}><p>{entry.detail}</p></div>
          </li>
        )
      })}
    </ol>
  )
}
