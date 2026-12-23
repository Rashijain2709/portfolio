import { lazy, Suspense, useState } from 'react'
import { education, jobs, profile, projects, skills, training, type SkillGroup } from './data'

// Text renders immediately; the 3D code loads after it.
const HeroScene = lazy(() => import('./scenes/HeroScene'))
const KeyboardScene = lazy(() => import('./scenes/KeyboardScene'))
const ProjectScene = lazy(() => import('./scenes/ProjectScene'))

const GROUPS: { name: SkillGroup; className: string }[] = [
  { name: 'Language', className: 'g-language' },
  { name: 'Interface', className: 'g-interface' },
  { name: 'State & data', className: 'g-state' },
  { name: 'Backend', className: 'g-backend' },
  { name: 'Tools', className: 'g-tools' },
]

const external = { target: '_blank', rel: 'noreferrer' }

function Header() {
  return (
    <header className="site-header">
      <a className="wordmark" href="#top">Rashi Jain</a>
      <nav aria-label="Main">
        <a href="#work">Work</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a className="nav-contact" href="#contact">Contact</a>
      </nav>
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
        <h1>Rashi{' '}<br />Jain</h1>
        <p className="lede">
          Frontend developer in Mumbai. I build the React and TypeScript interfaces behind ERP portals and payment apps.
        </p>
        <div className="actions">
          <a className="button primary" href="#projects">See projects</a>
          <a className="button" href={profile.resume} download>Download resume</a>
          <button className="button" type="button" onClick={() => setApart(!apart)}>
            {apart ? 'Put the UI together' : 'Take the UI apart'}
          </button>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="about wrap">
      <p>
        I have 2.5 years of experience turning complex workflows into clear, responsive screens. I care about{' '}
        <mark>reusable components</mark>, sensible state management with Redux and TanStack Query, and pages that{' '}
        <mark>load fast</mark>.
      </p>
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
          <h2>What I type with</h2>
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

function Projects() {
  const [index, setIndex] = useState(0)
  const project = projects[index]
  return (
    <section className="wrap section" id="projects">
      <h2>Things I’ve built</h2>
      <div className="projects">
        <ul className="project-list">
          {projects.map((p, i) => (
            <li key={p.id}>
              <button type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>
                <span className="project-name">{p.name}</span>
                <span className="project-kind">{p.kind}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className={`project-view tone-${project.id}`}>
          <Suspense fallback={<div className="project-stage" />}>
            <ProjectScene id={project.id} name={project.name} />
          </Suspense>
          <div className="project-info" aria-live="polite">
            <h3>{project.name}</h3>
            {project.dates && <p className="project-dates">{project.dates}</p>}
            <p>{project.description}</p>
            <ul className="stack" aria-label="Tech stack">{project.stack.map((s) => <li key={s}>{s}</li>)}</ul>
            {(project.live || project.code) && (
              <p className="project-links">
                {project.live && <a className="text-link" href={project.live} {...external} aria-label={`Visit the ${project.name} site`}>Visit site</a>}
                {project.code && <a className="text-link" href={project.code} {...external} aria-label={`View the ${project.name} code on GitHub`}>View code</a>}
              </p>
            )}
          </div>
        </div>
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
        <h2>Have an interface that needs building?</h2>
        <a className="email" href={`mailto:${profile.email}`}>{profile.email}</a>
        <div className="actions">
          <button className="button on-dark" type="button" onClick={copy} aria-live="polite">
            {status === 'copied' ? 'Email copied' : status === 'failed' ? 'Copy blocked, select it above' : 'Copy email'}
          </button>
          <a className="button on-dark" href={profile.resume} download>Download resume</a>
          <a className="button on-dark" href={profile.linkedin} {...external}>LinkedIn</a>
          <a className="button on-dark" href={profile.github} {...external}>GitHub</a>
        </div>
        <p className="colophon">{profile.location}</p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <a className="skip" href="#work">Skip to work</a>
      <Header />
      <main>
        <Hero />
        <About />
        <Work />
        <Skills />
        <Projects />
        <Learning />
      </main>
      <Contact />
    </>
  )
}
