import { useEffect, useRef, useState } from 'react'
import bishopImage from './assets/Chess_bdt45.svg'
import brilliantIcon from './assets/brilliant!.png'
import checkIcon from './assets/check.webp'
import copyIcon from './assets/copy.png'
import flagImage from './assets/flag.png'
import gmSymbol from './assets/gm_symbol.png'
import githubLogo from './assets/github_PNG15.png'
import kingImage from './assets/Chess_kdt45.svg'
import knightImage from './assets/Chess_ndt45.svg'
import profileImage from './assets/pfp.png'
import queenImage from './assets/Chess_qdt45.svg'
import rookImage from './assets/Chess_rdt45.svg'
import resumePdf from './assets/resume.pdf'
import tamuLogo from './assets/tamu.png'
import './App.css'

const pieces = [
  { square: 10, image: kingImage, title: 'About me', tone: 'light' },
  { square: 18, image: queenImage, title: "Projects I've made", tone: 'dark' },
  { square: 26, image: knightImage, title: "Work I've done", tone: 'light' },
  { square: 34, image: bishopImage, title: 'Other cool stuff', tone: 'dark' },
  { square: 42, image: rookImage, title: "What's this?", tone: 'light' },
]

const projectCards = [
  {
    tag: 'Em',
    cardTitle: 'CubeSat power architecture',
    cardDescription: 'Power distribution and design validation for a mission-critical spacecraft platform.',
    cardBullets: ['Subsystem budgets', 'Load behavior', 'Integration constraints'],
    detailTitle: 'Designing power for a CubeSat',
    detailDescription: 'This work explores how electrical power is budgeted, routed, and checked across spacecraft subsystems. The goal is to make the power architecture understandable before hardware integration.',
    detailBullets: ['Track the needs of each subsystem against the available power budget.', 'Use circuit simulation to examine expected load behavior.', 'Review interfaces and validation needs before integration.'],
  },
  {
    tag: 'Embedded Systems',
    cardTitle: 'ESP desk',
    cardDescription: 'ESP32 powered controller with programmable screens and macros',
    cardBullets: ['ESP32', 'C++', 'Python', 'Circuits'],
    detailTitle: 'An ESP32-powered macro controller',
    detailDescription: 'ESP desk is a programmable controller built around an ESP32, with customizable screens and macro actions. Its software and supporting circuits bring the controls together in a compact desktop device.',
    detailBullets: ['This project was built using C++ and python. C++ for the firmware on the ESP32, and python for the backend that controls the macros, automations, and other features.',
      'I prototyped the circuit for this project on a breadboard',
       'A full working demo video can be seen in the README file on this projects repo on github'],
  },
  {
    tag: 'Web',
    cardTitle: 'Chess-themed portfolio',
    cardDescription: 'A React portfolio that uses a chessboard as its navigation.',
    cardBullets: ['Responsive interface', 'React and Vite', 'Interactive navigation'],
    detailTitle: 'A portfolio built around the chessboard',
    detailDescription: 'The site turns a familiar chessboard into a navigation surface. Each piece leads to a section, while a restrained visual system keeps the project and experience content in focus.',
    detailBullets: ['Build the interface with React and Vite.', 'Use state-driven section changes instead of a separate routing library.', 'Adapt the board and project gallery to different screen sizes.'],
  },
  {
    tag: 'Research',
    cardTitle: 'Signal analysis toolkit',
    cardDescription: 'An exploration of signal processing and engineering visualization.',
    cardBullets: ['Sensor data', 'Filtering methods', 'Visual analysis'],
    detailTitle: 'Exploring signals through analysis',
    detailDescription: 'This concept focuses on a practical path from raw sensor readings to interpretable plots, with filtering and visualization helping make patterns easier to inspect.',
    detailBullets: ['Prepare sensor data for analysis.', 'Compare filtering approaches for noisy measurements.', 'Visualize results to review assumptions and trends.'],
  },
  {
    tag: 'Hardware',
    cardTitle: 'PCB debug station',
    cardDescription: 'A bench concept for faster board debugging and validation.',
    cardBullets: ['Test-point planning', 'Failure notes', 'Bring-up support'],
    detailTitle: 'Making board bring-up easier to inspect',
    detailDescription: 'This bench concept gathers the information and test access needed to investigate a board methodically, from locating useful measurement points to recording what each test reveals.',
    detailBullets: ['Plan access to important signals and power rails.', 'Document likely failure modes and diagnostic steps.', 'Keep test results organized during subsystem validation.'],
  },
  {
    tag: 'Automation',
    cardTitle: 'Mission ops dashboard',
    cardDescription: 'A concept interface for telemetry and subsystem status.',
    cardBullets: ['Subsystem health', 'Key telemetry', 'Status alerts'],
    detailTitle: 'A clearer view of mission status',
    detailDescription: 'This dashboard concept brings key subsystem readings into one operational view, helping an operator notice status changes and decide what needs attention.',
    detailBullets: ['Summarize the current health of each subsystem.', 'Surface the telemetry values most useful to operators.', 'Highlight status changes that may need follow-up.'],
  },
  {
    tag: 'Simulation',
    cardTitle: 'Thermal trade studies',
    cardDescription: 'Early thermal modeling to compare design options.',
    cardBullets: ['Heat paths', 'Risk areas', 'Design margins'],
    detailTitle: 'Comparing thermal design choices',
    detailDescription: 'This study concept uses early models to compare how heat moves through a design, making thermal risks and assumptions visible before committing to fabrication.',
    detailBullets: ['Compare candidate heat paths and interfaces.', 'Identify areas that may need additional thermal attention.', 'Record model assumptions alongside design margins.'],
  },
  {
    tag: 'Data',
    cardTitle: 'Subsystem health reports',
    cardDescription: 'Concise reports for engineering evidence and trends.',
    cardBullets: ['Key measurements', 'Anomaly review', 'Team summaries'],
    detailTitle: 'Turning subsystem data into useful reports',
    detailDescription: 'This reporting concept groups engineering measurements into a concise review, connecting important trends and anomalies with context that supports team decisions.',
    detailBullets: ['Collect the measurements most relevant to subsystem health.', 'Call attention to unusual values and emerging trends.', 'Present findings in a format that supports engineering reviews.'],
  },
]

function App() {
  const [selectedPiece, setSelectedPiece] = useState(null)
  const [activePage, setActivePage] = useState('home')
  const [transition, setTransition] = useState(null)
  const [isDesktop, setIsDesktop] = useState(false)
  const [copiedContact, setCopiedContact] = useState(null)
  const [selectedProject, setSelectedProject] = useState(null)
  const projectsRef = useRef(null)
  const pieceAtSquare = new Map(pieces.map((piece) => [piece.square, piece]))

  useEffect(() => {
    if (!transition) return undefined

    const timer = window.setTimeout(() => {
      setActivePage(transition.destination)
      setTransition(null)
    }, 520)

    return () => window.clearTimeout(timer)
  }, [transition])

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px)')

    const handleChange = () => {
      setIsDesktop(mediaQuery.matches)
    }

    handleChange()
    mediaQuery.addEventListener('change', handleChange)

    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  const scrollProjects = (direction) => {
    const carousel = projectsRef.current
    if (!carousel) return

    const firstCard = carousel.querySelector('.project-card')
    const gap = 18
    const scrollAmount = firstCard ? firstCard.getBoundingClientRect().width + gap : 300
    carousel.scrollLeft += direction * scrollAmount
  }

  const copyContact = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedContact(label)
      window.setTimeout(() => setCopiedContact(null), 1600)
    } catch {
      setCopiedContact(null)
    }
  }

  return (
    <main className="home" aria-label="Personal portfolio home">
      {activePage === 'home' && !transition && (
        <header className="identity">
          <h1>Manan Mishra</h1>
          <img className="gm-symbol" src={gmSymbol} alt="Grandmaster" />
          <img className="flag-symbol" src={flagImage} alt="United States flag" />
        </header>
      )}
      {transition ? (
        <div className="loading-screen" role="status" aria-label={`Loading ${transition.title}`}>
          <div className="loading-piece-square">
            <img src={transition.image} alt="" />
          </div>
        </div>
      ) : activePage === 'about' ? (
        <section className="about-page" aria-labelledby="about-title">
          <button className="back-button" onClick={() => setActivePage('home')} type="button">
            <span aria-hidden="true">←</span> Back to board
          </button>
          <h2 id="about-title">About me</h2>
          <div className="about-content">
            <div className="about-portrait">
              <img className="about-photo" src={profileImage} alt="Manan Mishra" />
              <img className="tamu-symbol" src={tamuLogo} alt="Texas A&M University" />
            </div>
            <div className="about-copy">
              <p>
                Hello, welcome to my portfolio! My name is Manan Mishra and I'm from Austin. I am currently studying Computer
                Engineering at Texas A&M University, and I also have a minor in Mathematics. I have a strong background in both
                hardware and software engineering (check out my projects!), and an interest in embedded systems. I enjoy working
                with technology, and learning more things about it. I hope to one day make somewhat an impact in society with the
                skills and knowledge I gather. Other than that, I love music, videogames, anime, and chess(really??).
              </p>
              <div className="about-facts">
                <article className="about-fact">
                  <span className="fact-label">University</span>
                  <h3>Texas A&amp;M</h3>
                </article>
                <article className="about-fact">
                  <span className="fact-label">Major</span>
                  <h3>Computer Engineering</h3>
                </article>
                <a
                  className="about-fact about-fact--link"
                  href={resumePdf}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Open resume in a new tab"
                >
                  <span className="fact-label">Open</span>
                  <h3>Resume</h3>
                </a>
                <article className="about-fact about-fact--wide">
                  <span className="fact-label">Contact</span>
                  <div className="contact-details">
                    <div className="contact-row">
                      <h3>manan.mishra@tamu.edu</h3>
                      <button
                        className="copy-button"
                        type="button"
                        onClick={() => copyContact('email', 'manan.mishra@tamu.edu')}
                        aria-label={copiedContact === 'email' ? 'Email copied' : 'Copy email address'}
                        title={copiedContact === 'email' ? 'Copied' : 'Copy email address'}
                      >
                        <img src={copiedContact === 'email' ? checkIcon : copyIcon} alt="" aria-hidden="true" />
                      </button>
                    </div>
                    <div className="contact-row">
                      <h3>(512)-203-1690</h3>
                      <button
                        className="copy-button"
                        type="button"
                        onClick={() => copyContact('phone', '(512)-203-1690')}
                        aria-label={copiedContact === 'phone' ? 'Phone number copied' : 'Copy phone number'}
                        title={copiedContact === 'phone' ? 'Copied' : 'Copy phone number'}
                      >
                        <img src={copiedContact === 'phone' ? checkIcon : copyIcon} alt="" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>
      ) : activePage === 'work' ? (
        <section className="work-page" aria-labelledby="work-title">
          <button className="back-button" onClick={() => setActivePage('home')} type="button">
            <span aria-hidden="true">←</span> Back to board
          </button>
          <h2 id="work-title">Work I&apos;ve done</h2>
          <div className="work-content">
            <article className="experience">
              <div className="experience-heading">
                <div>
                  <h3>AggieSat Laboratory</h3>
                  <p className="experience-organization">Texas A&amp;M University</p>
                </div>
                <p className="experience-dates">Nov. 2025 – Present</p>
              </div>
              <h4>Systems Engineer, Electrical Power Subsystem</h4>
              <p>
                Working on the AggieSat-8 CubeSat electrical power subsystem,
                designing and integrating spacecraft power distribution from the
                International Space Station.
              </p>
              <ul>
                <li>Manage a 60 W power budget and distribute power across four spacecraft subsystems.</li>
                <li>Translate system requirements into circuit, PCB, battery-management, and interface design considerations.</li>
                <li>Develop and simulate circuits with Altium Designer and NI Multisim, using Python for engineering analysis.</li>
                <li>Support verification, validation, hardware integration, and debugging during bring-up and design reviews.</li>
              </ul>
            </article>
          </div>
        </section>
      ) : activePage === 'projects' ? (
        <section className="projects-page" aria-labelledby="projects-title">
          <button className="back-button" onClick={() => setActivePage('home')} type="button">
            <span aria-hidden="true">←</span> Back to board
          </button>
          <div className="page-header">
            <h2 id="projects-title">Projects I&apos;ve made</h2>
            <a
              className="github-link"
              href="https://github.com/MananM2m/"
              target="_blank"
              rel="noreferrer"
              aria-label="Visit Manan Mishra on GitHub"
            >
              <img src={githubLogo} alt="GitHub logo" />
            </a>
          </div>
          <div className="projects-shell">
            {isDesktop && (
              <>
                <button
                  className="scroll-arrow scroll-arrow--left"
                  type="button"
                  aria-label="Scroll projects left"
                  onClick={() => scrollProjects(-1)}
                >
                  ‹
                </button>
                <button
                  className="scroll-arrow scroll-arrow--right"
                  type="button"
                  aria-label="Scroll projects right"
                  onClick={() => scrollProjects(1)}
                >
                  ›
                </button>
              </>
            )}
            <div
              className="projects-marquee"
              ref={projectsRef}
              aria-label="Project gallery"
              onWheel={(event) => {
                event.preventDefault()
                event.currentTarget.scrollLeft += event.deltaY * 0.9
              }}
            >
              <div className="projects-track">
                {[...projectCards, ...projectCards].map((project, index) => (
                  <a
                    className="project-card"
                    href={`#project-${(index % projectCards.length) + 1}`}
                    key={`${project.cardTitle}-${index}`}
                    onClick={(event) => {
                      event.preventDefault()
                      setSelectedProject(project)
                      setActivePage('project-detail')
                    }}
                    aria-label={`View details for ${project.cardTitle}`}
                  >
                    <span className="project-tag">{project.tag}</span>
                    <h3>{project.cardTitle}</h3>
                    <p>{project.cardDescription}</p>
                    <ul>
                      {project.cardBullets.map((bullet) => (
                        <li key={`${project.cardTitle}-${bullet}`}>{bullet}</li>
                      ))}
                    </ul>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      ) : activePage === 'project-detail' && selectedProject ? (
        <section className="project-detail-page projects-page" aria-labelledby="project-detail-title">
          <button className="back-button" onClick={() => setActivePage('projects')} type="button">
            <span aria-hidden="true">←</span> Back to projects
          </button>
          <div className="project-detail-content">
            <span className="project-tag">{selectedProject.tag}</span>
            <h2 id="project-detail-title">{selectedProject.detailTitle}</h2>
            <p>{selectedProject.detailDescription}</p>
            {selectedProject.cardTitle === 'ESP desk' && (
              <a
                className="project-repository-link"
                href="https://github.com/MananM2m/espdesk"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            )}
            <h3>Highlights</h3>
            <ul className="project-detail-list">
              {selectedProject.detailBullets.map((bullet) => (
                <li key={`${selectedProject.detailTitle}-${bullet}`}>{bullet}</li>
              ))}
            </ul>
          </div>
        </section>
      ) : activePage === 'links' ? (
        <section className="links-page" aria-labelledby="links-title">
          <button className="back-button" onClick={() => setActivePage('home')} type="button">
            <span aria-hidden="true">←</span> Back to board
          </button>
          <h2 id="links-title">Other cool stuff</h2>
          <div className="links-grid">
            <a className="link-card" href="https://github.com/MananM2m/" target="_blank" rel="noreferrer">
              <span className="link-tag">Code</span>
              <h3>GitHub</h3>
              <p>Projects, experiments, and code I&apos;m actively building.</p>
            </a>
            <a className="link-card" href={resumePdf} target="_blank" rel="noreferrer">
              <span className="link-tag">Resume</span>
              <h3>Resume</h3>
              <p>My credentials, experience, and technical background.</p>
            </a>
            <a className="link-card" href="https://www.chess.com/member/mananm2m" target="_blank" rel="noreferrer">
              <span className="link-tag">Game</span>
              <h3>Chess</h3>
              <p>My competitive chess profile and ongoing training.</p>
            </a>
          </div>
        </section>
      ) : activePage === 'info' ? (
        <section className="info-page" aria-labelledby="info-title">
          <button className="back-button" onClick={() => setActivePage('home')} type="button">
            <span aria-hidden="true">←</span> Back to board
          </button>
          <h2 id="info-title">What&apos;s this?</h2>
          <div className="info-grid">
            <article className="info-card">
              <h3>Portfolio concept</h3>
              <p>
                This section is a placeholder for the larger story behind the site and its visual theme.
                It gives the board-based portfolio a final destination with room for future context.
              </p>
            </article>
            <article className="info-card">
              <h3>Why the chessboard</h3>
              <p>
                The chess motif is meant to feel intentional and memorable, using each piece as a launchpad
                for a different part of my work, background, and interests.
              </p>
            </article>
            <article className="info-card">
              <h3>Future updates</h3>
              <p>
                I can replace these blocks with a more detailed bio, mission statement, or explanation of the
                design decisions as the portfolio evolves.
              </p>
            </article>
          </div>
        </section>
      ) : (
        <div className="chessboard" role="group" aria-label="Choose a section">
          {Array.from({ length: 64 }, (_, index) => {
            const piece = pieceAtSquare.get(index)
            const isLightSquare = (Math.floor(index / 8) + (index % 8)) % 2 === 0

            return (
              <div
                className={`square ${isLightSquare ? 'square--light' : 'square--dark'}`}
                key={index}
              >
                {piece && (
                  <button
                    aria-label={piece.title}
                    aria-pressed={selectedPiece === piece.title}
                    className={`piece piece--${piece.tone}${selectedPiece === piece.title ? ' piece--selected' : ''}`}
                    onClick={() => {
                      if (
                        piece.title === 'About me' ||
                        piece.title === "Work I've done" ||
                        piece.title === "Projects I've made" ||
                        piece.title === 'Other cool stuff' ||
                        piece.title === "What's this?"
                      ) {
                        setTransition({
                          destination:
                            piece.title === 'About me'
                              ? 'about'
                              : piece.title === "Work I've done"
                                ? 'work'
                                : piece.title === "Projects I've made"
                                  ? 'projects'
                                  : piece.title === 'Other cool stuff'
                                    ? 'links'
                                    : 'info',
                          image: piece.image,
                          title: piece.title,
                        })
                      } else {
                        setSelectedPiece(selectedPiece === piece.title ? null : piece.title)
                      }
                    }}
                    type="button"
                  >
                    <img className="piece-symbol" src={piece.image} alt="" aria-hidden="true" />
                    <img className="brilliant-icon" src={brilliantIcon} alt="" aria-hidden="true" />
                    <span className="piece-label" aria-hidden="true">{piece.title}</span>
                  </button>
                )}
              </div>
            )
          })}
        </div>
      )}
      {activePage === 'home' && !transition && (
        <p className="desktop-note">This page is meant to be viewed on a desktop for the best experience</p>
      )}
    </main>
  )
}

export default App
