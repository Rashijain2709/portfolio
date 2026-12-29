import { lazy, Suspense, useEffect, useState } from 'react'
import { education, jobs, profile, projects, services, skills, training, type Project, type SkillGroup } from './data'

// Text renders immediately; the 3D code loads after it.
const HeroScene = lazy(() => import('./scenes/HeroScene'))
const KeyboardScene = lazy(() => import('./scenes/KeyboardScene'))

const GROUPS: { name: SkillGroup; className: string }[] = [
  { name: 'Language', className: 'g-language' },
  { name: 'Interface', className: 'g-interface' },
  { name: 'State & data', className: 'g-state' },
  { name: 'Backend', className: 'g-backend' },
  { name: 'Tools', className: 'g-tools' },
]

const external = { target: '_blank', rel: 'noreferrer' }

const NAV = [['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'], ['services', 'Services'], ['work', 'Experience'], ['contact', 'Contact']]

function Social() {
  return (
    <div className="social">
      <a href={profile.linkedin} {...external} aria-label="LinkedIn">
        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M3 9h4v12H3zM5 3a2.2 2.2 0 1 1 0 4.4A2.2 2.2 0 0 1 5 3Zm4.5 6h3.8v1.7c.6-1.1 1.9-2 3.8-2 3.4 0 4.4 2.1 4.4 5.3v7h-4v-6.3c0-1.6-.3-2.8-1.9-2.8s-2.1 1.2-2.1 2.8V21h-4z" /></svg>
      </a>
      <a href={profile.github} {...external} aria-label="GitHub">
        <svg viewBox="0 0 16 16" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38v-1.49c-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 8 0Z" /></svg>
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
  return (
    <header className="site-header">
      <a className="monogram" href="#top" aria-label="Rashi Jain, back to top">RJ</a>
      <button className="menu-button" type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      <nav id="menu" className={open ? 'open' : undefined} aria-label="Main">
        {NAV.map(([id, name]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{name}</a>)}
      </nav>
      <Social />
    </header>
  )
}

function Hero() {
  const [apart, setApart] = useState(true)
  return (
    <section className="hero" id="top">
      <Suspense fallback={<div className="hero-stage" />}>
        <HeroScene apart={apart} />
      </Suspense>
      <div className="hero-copy">
        <p className="hello">Hello, I’m</p>
        <h1>Rashi Jain</h1>
        <p className="role">{profile.role}</p>
        <p className="lede">I build React and TypeScript interfaces for business portals, payment apps and online shops, from {profile.location}.</p>
        <div className="actions">
          <a className="button primary" href="#contact">Hire me</a>
          <a className="button" href="#projects">See my projects</a>
        </div>
        <button className="toggle-3d" type="button" onClick={() => setApart(!apart)}>{apart ? 'Put the 3D page together' : 'Take the 3D page apart'}</button>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className={`about wrap section${profile.photo ? ' with-photo' : ''}`} id="about">
      {profile.photo && <img className="photo" src={profile.photo} alt="Rashi Jain" width="800" height="1000" />}
      <div className="about-text">
        <h2>About me</h2>
        <p className="big">I turn complicated work into screens that are <mark>clear</mark>, <mark>fast</mark> and easy to use.</p>
        <p>
          I am a frontend developer at {jobs[0].company}, where I built the interface of an ERP portal in React and TypeScript. Before that
          I worked on a digital payment app: money transfers, bill payments and e-gifts.
        </p>
        <p>
          I studied {education.degree.replace('B.Tech, ', '')} at {education.school}. In my own projects I also build the server and the database, which helps me
          work well with backend teams.
        </p>
        <a className="button" href={profile.resume} download>Download resume</a>
      </div>
      <dl className="facts">
        <div><dt>years of experience</dt><dd>{profile.experience}</dd></div>
        <div><dt>projects you can open online</dt><dd>{projects.filter((p) => p.live).length}</dd></div>
        <div><dt>tools and languages</dt><dd>{skills.length}</dd></div>
      </dl>
    </section>
  )
}

function Work() {
  return (
    <section className="wrap section" id="work">
      <h2>Where I’ve worked</h2>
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
        <div className="section-head">
          <h2>My skills</h2>
          <p className="skill-detail" aria-live="polite">
            <strong>{skill.name}</strong>
            <span>{skill.usedIn.length ? `Where I’ve used it: ${skill.usedIn.join(', ')}` : skill.group}</span>
          </p>
        </div>
        <Suspense fallback={<div className="keyboard-stage" />}>
          <KeyboardScene active={active} onSelect={setActive} />
        </Suspense>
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

function Projects() {
  return (
    <section className="wrap section" id="projects">
      <h2>My projects</h2>
      <p className="section-intro">These are real pictures of the live sites. <span className="mouse-hint">Rest your mouse on one to see more of the page.</span></p>
      <div className="projects">
        {projects.filter((p) => p.image).map((p) => (
          <article key={p.id} className={`project tone-${p.id}`}>
            <a className="project-shot" href={p.live} {...external} tabIndex={-1} aria-hidden="true">
              <img src={p.image} alt="" loading="lazy" />
            </a>
            <div className="project-info">
              <h3>{p.name}</h3>
              <p className="project-kind">{p.kind}</p>
              <p>{p.description}</p>
              <ul className="stack" aria-label="Built with">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
              <ProjectLinks project={p} />
            </div>
          </article>
        ))}
      </div>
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

function Services() {
  return (
    <section className="services" id="services">
      <div className="wrap section">
        <h2>What I can do for you</h2>
        <ul>
          {services.map((s) => (
            <li key={s.name}>
              <h3>{s.name}</h3>
              <p>{s.text}</p>
              <p className="proof">Done for: {s.proof}</p>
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

function Contact() {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle')
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
    setTimeout(() => setStatus('idle'), 2500)
  }
  return (
    <footer className="contact" id="contact">
      <div className="wrap">
        <h2>Let’s work together</h2>
        <p className="contact-intro">Have a job, a project or a question? Send me an email.</p>
        <a className="email" href={`mailto:${profile.email}`}>{profile.email}</a>
        <div className="actions">
          <button className="button on-dark" type="button" onClick={copy} aria-live="polite">
            {status === 'copied' ? 'Email copied' : status === 'failed' ? 'Copy blocked, select it above' : 'Copy email'}
          </button>
          <a className="button on-dark" href={profile.resume} download>Download resume</a>
          <a className="button on-dark" href={profile.linkedin} {...external}>LinkedIn</a>
          <a className="button on-dark" href={profile.github} {...external}>GitHub</a>
        </div>
        <p className="colophon"><span>{profile.location}</span><span>© {new Date().getFullYear()} Rashi Jain. All rights reserved.</span></p>
      </div>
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
    </>
  )
}
