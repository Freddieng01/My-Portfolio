import { useEffect, useState } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  Bot,
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Database,
  Smartphone,
  X,
} from 'lucide-react'
import './App.css'

const githubProfile = 'https://github.com/Freddieng01'
// TODO: Replace with Fanwell Ng'onga's LinkedIn profile URL.
const linkedInProfile = ''
// TODO: Replace with Fanwell Ng'onga's professional email address.
const professionalEmail = ''
// TODO: Add the final PDF as public/Fanwell-Ngonga-CV.pdf and update this link if needed.
const cvPath = '/Fanwell-Ngonga-CV.pdf'
const currentYear = 2026

const skillGroups = [
  {
    title: 'Languages',
    icon: Code2,
    skills: ['JavaScript', 'TypeScript', 'Python', 'HTML', 'CSS', 'SQL'],
  },
  {
    title: 'Frontend',
    icon: Smartphone,
    skills: ['React', 'React Native', 'Tailwind CSS'],
  },
  {
    title: 'Backend',
    icon: Database,
    skills: ['Node.js', 'Express.js', 'PHP', 'Laravel'],
  },
  {
    title: 'Data & Cloud',
    icon: Database,
    skills: ['Firebase', 'Firestore', 'MySQL', 'Supabase', 'SQL & NoSQL'],
  },
  {
    title: 'AI & Developer Tools',
    icon: Bot,
    skills: ['Google Gemini API', 'Git', 'GitHub', 'API integration'],
  },
]

const projects = [
  {
    title: 'CampusGuide AI',
    status: 'COMPLETED & DEPLOYED',
    statusTone: 'green',
    featured: true,
    description:
      'An AI-powered university companion for UNILUS Pioneer Campus, combining student support, authentication, maintenance assistance and an integrated campus chatbot.',
    stack: ['React Native', 'TypeScript', 'Firebase', 'Firestore', 'Node.js', 'Gemini API'],
    github: 'https://github.com/Freddieng01/CampusGuide-AI',
    // TODO: Add a verified APK, web demo or store link when available.
    demo: '',
    visual: 'campus',
  },
  {
    title: 'BookOasis Management',
    status: 'LIVE REAL-WORLD APPLICATION',
    statusTone: 'blue',
    featured: true,
    description:
      'A real-world bookstore operations system for inventory, stock monitoring, sales history, pricing and configurable sales commissions.',
    stack: ['React', 'TypeScript', 'Supabase', 'Tailwind CSS'],
    github: 'https://github.com/Freddieng01/bookoasis-accounting',
    // TODO: Add a verified public demo URL. Do not expose the live business database or customer data.
    demo: '',
    visual: 'book',
  },
  {
    title: 'Smart Farm Management',
    status: 'WORKING PROTOTYPE',
    statusTone: 'purple',
    featured: false,
    description:
      'A database-driven agricultural platform prototype with farm operations, crop and livestock, inventory, employee and finance/reporting modules.',
    stack: ['Laravel', 'PHP', 'MySQL', 'React', 'Sanctum'],
    github: 'https://github.com/Freddieng01/smart-farm-management-',
    // TODO: Add a verified prototype demo URL if the application is safely deployable.
    demo: '',
    visual: 'farm',
  },
] as const

function ProjectVisual({ type }: { type: 'campus' | 'book' | 'farm' }) {
  if (type === 'campus') {
    return (
      <div className="project-visual campus-visual" aria-label="CampusGuide AI interface preview">
        <div className="phone-frame">
          <div className="phone-top" />
          <div className="phone-greeting">Good morning, Alex</div>
          <div className="campus-actions">
            <span>Campus<br />map</span>
            <span>Ask AI</span>
          </div>
          <div className="chat-preview">
            <Bot size={15} />
            <div>
              <strong>CampusGuide</strong>
              <p>How can I help you today?</p>
            </div>
          </div>
        </div>
        <div className="visual-orbit orbit-one" />
        <div className="visual-orbit orbit-two" />
      </div>
    )
  }

  if (type === 'book') {
    return (
      <div className="project-visual book-visual" aria-label="BookOasis dashboard interface preview">
        <div className="dashboard-shell">
          <div className="dashboard-sidebar">
            <span className="sidebar-mark">B</span>
            <span /><span /><span /><span />
          </div>
          <div className="dashboard-main">
            <div className="dashboard-heading">
              <div><small>OVERVIEW</small><strong>Inventory</strong></div>
              <div className="avatar-dot">B</div>
            </div>
            <div className="metric-row">
              <div><small>IN STOCK</small><strong>1,248</strong></div>
              <div><small>SALES</small><strong>184</strong></div>
              <div><small>LOW STOCK</small><strong>12</strong></div>
            </div>
            <div className="chart-bars" aria-hidden="true">
              {[38, 58, 46, 72, 62, 88, 68, 92, 76, 98].map((height, index) => (
                <i key={index} style={{ height: `${height}%` }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="project-visual farm-visual" aria-label="Smart Farm dashboard interface preview">
      <div className="farm-map">
        <div className="farm-field field-a" />
        <div className="farm-field field-b" />
        <div className="farm-field field-c" />
        <div className="farm-road" />
        <div className="farm-pin">A1</div>
      </div>
      <div className="farm-summary">
        <small>FARM OVERVIEW</small>
        <strong>4 active fields</strong>
        <div className="summary-line"><span /><i /></div>
        <div className="summary-line"><span /><i /></div>
      </div>
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className={`nav ${scrolled ? 'nav-scrolled' : ''}`}>
        <a className="brand" href="#top" aria-label="Fanwell Ng'onga, home">
          <span>FN</span>
        </a>
        <button
          className="menu-button"
          type="button"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#stack" onClick={closeMenu}>Stack</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#contact" className="nav-contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-glow hero-glow-one" aria-hidden="true" />
          <div className="hero-glow hero-glow-two" aria-hidden="true" />
          <div className="hero-content reveal">
            <div className="status-pill"><span /> Available for opportunities</div>
            <p className="eyebrow">Full-Stack Web & Mobile Developer</p>
            <h1>Building practical<br /><em>digital solutions.</em></h1>
            <p className="hero-intro">
              Hi, I'm <strong>Fanwell Ng'onga</strong>. I design and develop useful web, mobile and
              backend products that solve real problems.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                View my projects <ArrowDown size={17} />
              </a>
              <a className="button button-secondary" href={cvPath} download>
                Download CV
              </a>
            </div>
            <div className="hero-links" aria-label="Social profiles">
              <a href={githubProfile} target="_blank" rel="noreferrer"><Code2 size={18} /> GitHub</a>
              {linkedInProfile ? (
                <a href={linkedInProfile} target="_blank" rel="noreferrer"><BriefcaseBusiness size={18} /> LinkedIn</a>
              ) : (
                // TODO: Add the LinkedIn link to the hero once the profile URL is available.
                <span className="placeholder-link"><BriefcaseBusiness size={18} /> LinkedIn <small>coming soon</small></span>
              )}
            </div>
          </div>

          <div className="portrait-panel reveal" aria-label="Portrait placeholder">
            <div className="portrait-backdrop">
              <div className="code-chip chip-one"><span>&lt;/&gt;</span> Full stack</div>
              <div className="code-chip chip-two"><Database size={15} /> Backed by data</div>
              <div className="portrait">
                <div className="portrait-head">FN</div>
                <div className="portrait-copy">
                  <span>FANWELL NG'ONGA</span>
                  <small>SOFTWARE DEVELOPER</small>
                </div>
              </div>
            </div>
            <div className="portrait-caption">
              <MapPin size={16} />
              <span>Lusaka, Zambia</span>
            </div>
          </div>
        </section>

        <section className="about section" id="about">
          <div className="section-heading">
            <p className="section-kicker">01 / ABOUT</p>
            <h2>Code with purpose.<br />Build for people.</h2>
          </div>
          <div className="about-grid">
            <div className="about-copy">
              <p>
                I am a software developer and final-year Information Technology student based in
                Lusaka, Zambia. I enjoy designing and developing practical software solutions across
                web, mobile and backend technologies.
              </p>
              <p>
                My experience includes an AI-integrated university mobile application, a real-world
                bookstore management system and a multi-module agricultural management platform.
              </p>
            </div>
            <div className="about-details">
              <div className="detail-card">
                <GraduationCap size={22} />
                <div>
                  <small>EDUCATION</small>
                  <strong>Bachelor of Information Technology</strong>
                  <span>University of Lusaka · Information Systems & Technology</span>
                </div>
              </div>
              <div className="detail-card">
                <BriefcaseBusiness size={22} />
                <div>
                  <small>CURRENT FOCUS</small>
                  <strong>Final year · Oct 2027 graduation</strong>
                  <span>Software engineering, AI and full-stack product development</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="stack section" id="stack">
          <div className="section-heading inline-heading">
            <div>
              <p className="section-kicker">02 / TECH STACK</p>
              <h2>Tools I use to build.</h2>
            </div>
            <p>Technologies established through my public and real-world project work.</p>
          </div>
          <div className="skill-grid">
            {skillGroups.map(({ title, icon: Icon, skills }) => (
              <article className="skill-card" key={title}>
                <div className="skill-card-heading">
                  <Icon size={20} />
                  <h3>{title}</h3>
                </div>
                <div className="skill-list">
                  {skills.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
              </article>
            ))}
          </div>
          <div className="exploring">
            <span>EXPLORING</span>
            <p>Dart · Flutter · FlutterFlow</p>
          </div>
        </section>

        <section className="projects section" id="projects">
          <div className="section-heading inline-heading">
            <div>
              <p className="section-kicker">03 / SELECTED WORK</p>
              <h2>Featured projects.</h2>
            </div>
            <a className="text-link" href={`${githubProfile}?tab=repositories`} target="_blank" rel="noreferrer">
              Explore GitHub <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="project-list">
            {projects.map((project) => (
              <article className={`project-card ${project.featured ? 'featured-project' : ''}`} key={project.title}>
                <ProjectVisual type={project.visual} />
                <div className="project-content">
                  <div className={`status-badge ${project.statusTone}`}><span /> {project.status}</div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  {project.title === 'CampusGuide AI' && (
                    <p className="feature-note">
                      Implemented: authentication, AI chat, maintenance support and admin approval.
                      Campus navigation and reminders remain planned.
                    </p>
                  )}
                  {project.title === 'BookOasis Management' && (
                    <p className="feature-note">
                      Implemented: Supabase-backed inventory and sales flows, stock updates and
                      configurable commission tracking.
                    </p>
                  )}
                  {project.title === 'Smart Farm Management' && (
                    <p className="feature-note">
                      Prototype modules include crops and livestock, inventory and equipment,
                      market and sales, finance and reporting.
                    </p>
                  )}
                  <div className="tech-list" aria-label="Technologies used">
                    {project.stack.map((tech) => <span key={tech}>{tech}</span>)}
                  </div>
                  <div className="project-actions">
                    <a href={project.github} target="_blank" rel="noreferrer">
                      <Code2 size={17} /> View source <ArrowUpRight size={15} />
                    </a>
                    {project.demo ? (
                      <a href={project.demo} target="_blank" rel="noreferrer">
                        Live demo <ArrowUpRight size={15} />
                      </a>
                    ) : (
                      // TODO: Replace each project placeholder with a verified demo link.
                      <span className="demo-placeholder">Demo link coming soon</span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="contact-card">
            <div>
              <p className="section-kicker">04 / CONTACT</p>
              <h2>Have a project or<br />opportunity in mind?</h2>
            </div>
            <div className="contact-actions">
              {professionalEmail ? (
                <a className="button button-primary" href={`mailto:${professionalEmail}`}>
                  <Mail size={17} /> Send an email
                </a>
              ) : (
                // TODO: Add professional email and replace this placeholder.
                <span className="button button-primary email-placeholder">
                  <Mail size={17} /> Email coming soon
                </span>
              )}
              <a className="button button-secondary" href={githubProfile} target="_blank" rel="noreferrer">
                <Code2 size={17} /> GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <a className="brand footer-brand" href="#top" aria-label="Back to top"><span>FN</span></a>
        <p>Designed & built by Fanwell Ng'onga.</p>
        <p>© {currentYear}</p>
      </footer>
    </div>
  )
}

export default App
