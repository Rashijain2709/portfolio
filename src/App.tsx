import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { education, jobs, profile, projects, services, skills, training, type Project, type SkillGroup } from './data'

// Text renders immediately; the 3D code loads after it.
const KeyboardScene = lazy(() => import('./scenes/KeyboardScene'))

const GROUPS: { name: SkillGroup; className: string }[] = [
  { name: 'Language', className: 'g-language' },
  { name: 'Interface', className: 'g-interface' },
  { name: 'State & data', className: 'g-state' },
  { name: 'Backend', className: 'g-backend' },
  { name: 'Tools', className: 'g-tools' },
]

const external = { target: '_blank', rel: 'noreferrer' }

const NAV = [['top', 'Home'], ['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'], ['services', 'Services'], ['work', 'Experience'], ['contact', 'Contact']]

function Social() {
  return (
    <div className="social">
      <a href={profile.linkedin} {...external} aria-label="LinkedIn">
        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M3 9h4v12H3zM5 3a2.2 2.2 0 1 1 0 4.4A2.2 2.2 0 0 1 5 3Zm4.5 6h3.8v1.7c.6-1.1 1.9-2 3.8-2 3.4 0 4.4 2.1 4.4 5.3v7h-4v-6.3c0-1.6-.3-2.8-1.9-2.8s-2.1 1.2-2.1 2.8V21h-4z" /></svg>
      </a>
      <a href={profile.github} {...external} aria-label="GitHub">
        <svg viewBox="0 0 16 16" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38v-1.49c-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 8 0Z" /></svg>
      </a>
      <a href={profile.instagram} {...external} aria-label="Instagram">
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17" cy="7" r="1.3" fill="currentColor" stroke="none" /></svg>
      </a>
    </div>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!open) return
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', key)
    return () => document.removeEventListener('keydown', key)
  }, [open])
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const check = () => setScrolled(window.scrollY > 40)
    check()
    window.addEventListener('scroll', check, { passive: true })
    return () => window.removeEventListener('scroll', check)
  }, [])
  return (
    <header className={`site-header${scrolled || open ? ' solid' : ''}${scrolled && !open ? ' scrolled' : ''}`}>
      <a className="monogram" href="#top" aria-label="Rashi Jain, back to top">RJ</a>
      <button className="menu-button" type="button" aria-expanded={open} aria-controls="menu" aria-label="Menu" onClick={() => setOpen(!open)}>
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><path d={open ? 'M5 5l14 14M19 5L5 19' : 'M3 6h18M3 12h18M3 18h18'} /></svg>
      </button>
      <nav id="menu" className={open ? 'open' : undefined} aria-label="Main">
        {NAV.map(([id, name]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{name}</a>)}
      </nav>
      <Social />
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-photo">
        <img src={profile.heroPhoto} alt="Rashi Jain, smiling, in a black top" fetchPriority="high" />
      </div>
      <div className="hero-copy">
        <p className="hello">Hello,</p>
        <h1>I’m Rashi Jain</h1>
        <p className="role">{profile.role}</p>
        <p className="place">{profile.location}</p>
        <a className="button" href="#contact">Hire me</a>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="wrap section" id="about">
      <h2>About me</h2>
      <div className="about">
        <div className="photo">
          <img src={profile.aboutPhoto} alt="Rashi Jain, close up, smiling" width="1030" height="1214" loading="lazy" />
        </div>
        <div className="about-text">
          <h3>I turn complicated work into screens that are easy to use</h3>
          <p>
            I am a frontend developer in {profile.location}, with {profile.experience} years of experience. At {jobs[0].company} I built the
            interface of an ERP portal in React and TypeScript, from sign-in to the admin pages.
          </p>
          <p>
            Before that I worked at T72 Endeavours on a digital payment app: money transfers, bill payments and e-gifts.
          </p>
          <p>
            I studied {education.degree.replace('B.Tech, ', '')} at {education.school}. In my own projects I also build the server and the database, which helps me
            work well with backend teams.
          </p>
          <a className="button" href={profile.resume} download>Download CV</a>
        </div>
      </div>
    </section>
  )
}

function Work() {
  return (
    <section className="wrap section" id="work">
      <h2>My experience</h2>
      <ol className="jobs">
        {jobs.map((job) => (
          <li key={job.dates} className="job">
            <div className="job-meta">
              <p>{job.dates}</p>
              <p>{job.place}</p>
            </div>
            <div>
              <h3>{job.title}</h3>
              <p className="company">{job.company}</p>
              <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Skills() {
  const [active, setActive] = useState(skills.findIndex((s) => s.name === 'React.js'))
  const skill = skills[active]
  return (
    <section className="skills" id="skills">
      <div className="wrap section">
        <h2>My skills</h2>
        <div className="skills-main">
          <div className="skills-copy">
            <h3>The tools I use at work and in my own projects</h3>
            <p>I mostly build with React and TypeScript, and I can also write the API and the database behind a page. Pick a key to see where I have used it.</p>
            <p className="years"><strong>{profile.experience}</strong><span>Years of<br />experience</span></p>
            <p className="skill-detail" aria-live="polite">
              <strong>{skill.name}</strong>
              <span>{skill.usedIn.length ? `Where I’ve used it: ${skill.usedIn.join(', ')}` : skill.group}</span>
            </p>
          </div>
          <Suspense fallback={<div className="keyboard-stage" />}>
            <KeyboardScene active={active} onSelect={setActive} />
          </Suspense>
        </div>
        <div className="skill-groups">
          {GROUPS.map((g) => (
            <div key={g.name}>
              <h3><i className={g.className} />{g.name}</h3>
              <ul>
                {skills.map((s, i) =>
                  s.group === g.name && (
                    <li key={s.name}>
                      <button type="button" aria-pressed={i === active} onClick={() => setActive(i)} onFocus={() => setActive(i)}>
                        {s.name}
                      </button>
                    </li>
                  ),
                )}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectLinks({ project }: { project: Project }) {
  if (!project.live && !project.code) return null
  return (
    <p className="project-links">
      {project.live && <a className="text-link" href={project.live} {...external} aria-label={`Visit the ${project.name} site`}>Visit site</a>}
      {project.code && <a className="text-link" href={project.code} {...external} aria-label={`View the ${project.name} code on GitHub`}>View code</a>}
    </p>
  )
}

function ProjectWindow({ project, onClose }: { project: Project; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    dialog.current?.showModal()
  }, [])
  const close = () => dialog.current?.close()
  return (
    // The dialog fills the screen, so a click on it and not on the panel is a click outside.
    <dialog ref={dialog} className="project-window" aria-labelledby="project-window-title" onClose={onClose} onClick={(e) => e.target === e.currentTarget && close()}>
      <div className="project-panel">
        <button type="button" className="project-close" onClick={close} aria-label="Close">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg>
        </button>
        <h2 id="project-window-title">{project.name}</h2>
        <div className="star-line" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="m12 2.6 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9z" /></svg>
        </div>
        <img src={project.image} alt={`The ${project.name} site`} />
        <h3>{project.kind}</h3>
        <p>{project.description}</p>
        <p className="quiet">Built with {project.stack.join(', ')}</p>
        <p className="project-buttons">
          {project.live && <a className="button" href={project.live} {...external} aria-label={`Visit the ${project.name} site`}>Visit site</a>}
          {project.code && <a className="button outline" href={project.code} {...external} aria-label={`View the ${project.name} code on GitHub`}>View code</a>}
        </p>
      </div>
    </dialog>
  )
}

function Projects() {
  const [open, setOpen] = useState<Project | null>(null)
  return (
    <section className="wrap section" id="projects">
      <h2>My latest projects</h2>
      <p className="section-intro">These are real pictures of the live sites. Open one to see the whole page and read about it.</p>
      <div className="projects">
        {projects.filter((p) => p.image).map((p) => (
          <button key={p.id} type="button" className="project" aria-haspopup="dialog" onClick={() => setOpen(p)}>
            <span className="project-shot"><img src={p.image} alt="" loading="lazy" /></span>
            <span className="project-name">{p.name}</span>
            <span className="project-kind">{p.kind}</span>
          </button>
        ))}
      </div>
      {open && <ProjectWindow key={open.id} project={open} onClose={() => setOpen(null)} />}
      <h3 className="more-title">More things I’ve built</h3>
      <ul className="more">
        {projects.filter((p) => !p.image).map((p) => (
          <li key={p.id}>
            <h4>{p.name}</h4>
            <p>{p.description}</p>
            <p className="quiet">{p.stack.join(', ')}</p>
            <ProjectLinks project={p} />
          </li>
        ))}
      </ul>
    </section>
  )
}

const ICONS = {
  screen: 'M3 4h18v12H3zM8 20h8M12 16v4',
  card: 'M3 5h18v14H3zM3 10h18M7 15h4',
  data: 'M4 8h15l-4-4M20 16H5l4 4',
  server: 'M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01',
}

function Services() {
  return (
    <section className="services" id="services">
      <div className="wrap section">
        <h2>My services</h2>
        <ul>
          {services.map((s) => (
            <li key={s.name}>
              <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICONS[s.icon]} /></svg>
              <h3>{s.name}</h3>
              <p>{s.text}</p>
              <p className="quiet">Done for: {s.proof}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Learning() {
  return (
    <section className="wrap section learning">
      <div>
        <h2>Education</h2>
        <h3>{education.school}</h3>
        <p>{education.degree}</p>
        <p className="quiet">{education.dates}, {education.score}</p>
      </div>
      <div>
        <h2>Training</h2>
        <ul>
          {training.map((t) => (
            <li key={t.name}>
              <h3>{t.name}</h3>
              <p>{t.by}</p>
              <p className="quiet">{t.dates}</p>
              {t.link && <a className="text-link" href={t.link} {...external} aria-label={`${t.name} certificate`}>Certificate</a>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

// Opens a new Gmail message to Rashi, ready to write.
const gmail = `https://mail.google.com/mail/?view=cm&fs=1&tf=cm&to=${encodeURIComponent(profile.email)}`

function Contact() {
  return (
    <footer className="contact" id="contact">
      <div className="wrap">
        <h2>Contact me</h2>
        <ul className="contact-list">
          <li>Email: <a href={`mailto:${profile.email}`}>{profile.email}</a></li>
          <li>Mobile: <a href={`tel:${profile.mobile.replace(/\s/g, '')}`}>{profile.mobile}</a></li>
          <li>LinkedIn: <a href={profile.linkedin} {...external}>{profile.name}</a></li>
        </ul>
        <a className="button on-dark chat" href={gmail} {...external}>Let’s Chat</a>
      </div>
      <p className="colophon">
        <span>Created by <a href="#top" title="Back to top">{profile.name}</a></span>
        <span className="bar" aria-hidden="true">|</span>
        <span>© {new Date().getFullYear()} All rights reserved</span>
      </p>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <a className="skip" href="#about">Skip to content</a>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Services />
        <Work />
        <Learning />
      </main>
      <Contact />
      <a className="to-top" href="#top" aria-label="Back to top">
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7" /></svg>
      </a>
    </>
  )
}
