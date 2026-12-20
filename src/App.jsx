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
import profileImage from './assets/pfp.webp'
import queenImage from './assets/Chess_qdt45.svg'
import rookImage from './assets/Chess_rdt45.svg'
import resumePdf from './assets/resume.pdf'
import tamuLogo from './assets/tamu.png'
import './App.css'

const pieces = [
  { square: 10, image: kingImage, title: 'About me', tone: 'light' },
  { square: 18, image: queenImage, title: "Projects I've made", tone: 'dark' },
  { square: 26, image: knightImage, title: "Work I've done", tone: 'light' },
  { square: 34, image: bishopImage, title: 'Coursework and certifications', tone: 'dark' },
  { square: 42, image: rookImage, title: "What's this?", tone: 'light' },
]

const pageTitles = {
  about: 'About me',
  work: "Work I've done",
  projects: "Projects I've made",
  links: 'Coursework and certifications',
  info: "What's this?",
}

const projectCards = [
  {
    tag: 'EPS',
    cardTitle: 'CubeSat power architecture',
    cardDescription: 'Power distribution and design validation for a CubeSat',
    cardBullets: ['Subsystem budgets', 'Load behavior', 'Integration constraints'],
    detailTitle: 'Designing power for a CubeSat',
    detailDescription: 'This is my work at the AggieSat Laboratory at Texas A&M. I\'ve been working in a team of 4 others to design the power architecture of the LOKI CubeSat, which is to be deployed on the ISS in 2028.',
    detailBullets: [
      'Track the needs of each subsystem against the available power budget',
      'Use tools such as Altium to design power circuitry',
      'Conduct trade studies',
      'Ensure system constraints are met',
      'Present work periodically to stakeholders or to management in design reviews',
      (navigate) => (
        <a
          className="project-repository-link"
          href="#work"
          onClick={(event) => {
            event.preventDefault()
            navigate('work')
          }}
        >
          More about my work at AggieSat
        </a>
      ),
    ],
  },
  {
  tag: 'Systems Programming & Computer Architecture',
  cardTitle: 'Chess Engine *IN PROGRESS*',
  repository: 'chess_engine',
  cardDescription: 'A chess engine built from scratch in C++20, focused on efficient bitboard representations, low-level optimization, and computer architecture research.',
  cardBullets: ['C++20 and 64-bit bitboards', 'SIMD and AVX-512 optimization', 'Performance benchmarking and assembly analysis'],
  detailTitle: 'High-performance chess engine from scratch',
  detailDescription: 'An ongoing project exploring the intersection of algorithms, systems programming, and computer architecture. The engine uses a modular bitboard-based architecture designed for efficient move generation, position evaluation, and search, with future plans for FPGA or ASIC-based hardware acceleration.',
  detailBullets: [
    'Designed a compact board representation using twelve 64-bit bitboards with 96 bytes of piece storage and no dynamic allocation.',
    'Implemented bitwise manipulation, directional shifts, bit scanning, population counting, and board mutation operations from scratch.',
    'Benchmarked four population-count algorithms across six input distributions and three compiler configurations, achieving a 27.6× improvement in bulk population-count throughput through native compilation.',
    'Analyzed generated x86 assembly to investigate compiler pattern recognition, hardware population-count instructions, SWAR, and AVX-512 vectorization.',
    'Developed comprehensive compile-time and runtime tests covering over 96,000 forward and reverse piece movements and 10,000 randomized test steps, with automated CI across Windows, Linux, and macOS.',
    'I started this project to deepen my understanding of low-level programming and computer architecture. My long-term goal is to explore hardware-software co-design by developing dedicated chess-engine acceleration modules.'
  ],
},
  {
    tag: 'Embedded Systems',
    cardTitle: 'Spotify Controller',
    repository: 'spotify_controller',
    cardDescription: 'Wave a hand to pause Spotify, skip tracks with a dial or joystick, and see what is playing on a two-line LCD.',
    cardBullets: ['Arduino', 'HC-SR04 ultrasonic sensor', 'Python and Spotipy'],
    detailTitle: 'Gesture control for Spotify',
    detailDescription: 'An Arduino reads the physical controls and displays the current track and artist on a 16×2 LCD. A Python script connects the device to Spotify over USB serial.',
    detailBullets: [
      'Moving a hand within 15 cm of the ultrasonic sensor toggles playback between play and pause',
      'The Arduino reads a potentiometer or joystick on A0. Values below 200 skip forward and values above 800 go back',
      'Python translates serial commands into Spotify Web API calls through Spotipy and sends track updates back to the display',
      'I originally wanted to make a sort of Apple CarPlay system for a really old car we had. I ran into a roadblock which was that this device would have to connect to the internet somehow, so instead this is what I ended up making.'
    ],
  },
  {
    tag: 'Embedded Systems',
    cardTitle: 'ESPDesk',
    repository: 'espdesk',
    cardDescription: 'An ESP32 desktop display and macro pad that switches between live system stats, network activity, and timers.',
    cardBullets: ['ESP32 and ST7789 display', 'Arduino firmware', 'Python plugins'],
    detailTitle: 'A programmable desktop monitor and macro pad',
    detailDescription: 'The MODE button cycles through tools on a 240×240 display. The ESP32 runs the timer and stopwatch locally, while a Python app supplies live data from the computer.',
    detailBullets: [
      'The firmware filters button bounce and detects long presses, each mode can override the default button macros',
      'The host sends only the data needed for the active mode over serial and a periodic heartbeat tells the ESP32 that the host is connected',
      'The Python app loads plugins dynamically, so contributors can add modes without editing the core application. The README includes a demo and plugin guide',
      'This project was inspired by steam decks. This was also the first project I actually used everyday, I have future plans for it as well which include making a companion app that runs on the PC its connected to.'
    ],
  },
  {
    tag: 'ML',
    cardTitle: 'Battery prediction model',
    repository: 'battery-prediction-model',
    cardDescription: 'A machine learning proof of concept that estimates power draw and remaining runtime from simulated battery readings.',
    cardBullets: ['Python and scikit-learn', 'XGBoost', 'FastAPI'],
    detailTitle: 'Estimating battery power and runtime',
    detailDescription: 'The simulator tracks a single cell as its load, charge, voltage, and temperature change. At each reading, the runtime estimate assumes the load stays at its current level.',
    detailBullets: [
      'The simulator models voltage drop from internal resistance and adds noise to power measurements',
      'Linear regression, random forest, and XGBoost compete separately for each target. Grouped three-fold cross-validation selects the model with the lowest root mean squared error',
      'Each simulated discharge run belongs entirely to either the training set or the holdout set to prevent data leakage',
      'A FastAPI service validates incoming readings, returns predictions, and exposes model metadata and readiness checks',
      'I started this project a long time ago when I was working on a compact ESP device that would run on battery (which I never ended up finishing :<). I recently updated it to reflect ML understanding after finishing some courses on it over the summer. This project is NOT affiliated with AggieSat Lab. '
    ],
  },
  {
    tag: 'Web Development',
cardTitle: 'Chess-themed personal portfolio',
repository: 'personal-website',
cardDescription: 'An interactive personal portfolio that replaces conventional website navigation with a chessboard, where each chess piece represents a different section of the website.',
cardBullets: ['React and JavaScript', 'Custom CSS animations', 'GitHub Pages'],
detailTitle: 'A personal portfolio built around a chessboard',
detailDescription: 'A responsive, single-page web application designed to showcase my engineering experience, technical projects, academic background, and personal interests.',
detailBullets: [
  'React hooks manage navigation, page transitions, viewport detection, project selection, and other interactive elements without requiring an external routing library',
  'Custom CSS animations, keyframes, transitions, and hover effects create a cohesive chess-inspired experience without relying on third-party animation libraries',
  'Responsive layouts use CSS Grid, Flexbox, and media queries to accommodate desktop and mobile devices, with keyboard accessibility and reduced-motion support',
  'Vite provides the development environment and optimized production builds, while GitHub Actions enables automated deployment through GitHub Pages',
  'The entire application runs client-side, eliminating the need for a backend server or database',
  (navigate) => (
    <>
      Read more about{' '}
      <a
        className="project-repository-link"
        href="#info"
        onClick={(event) => {
          event.preventDefault()
          navigate('info')
        }}
      >
        what this is
      </a>
    </>
  ),
],
  },
  
  {
    tag: 'OOP',
    cardTitle: 'Banking Application',
    cardDescription: 'A simple showcase of OOP mastery',
    cardBullets: ['Java', 'Object Oriented Programming', 'Data structures'],
    detailTitle: 'Desktop banking and account management system ',
    detailDescription: 'Java-based desktop banking simulation featuring user authentication, account management, transaction tracking, and automated bank statement generation',
    detailBullets: [
      'Users can register accounts and authenticate using passwords protected by salted BCrypt hashing', 
      'HashMaps provide efficient user and account lookup, while LinkedHashMaps maintain timestamped transaction histories in insertion order',
      'A persistent file-based storage system preserves user credentials, account balances, and transaction histories across application sessions',
      'Apache PDFBox generates downloadable PDF bank statements containing formatted transaction histories for individual accounts',
      'The graphical interface is built using Java Swing, with event-driven programming handling user interactions and banking operations',
      'This is a rather simple project but one I hold dear because its arguably taught me the most valuable things, mostly program design and how to learn new things through research and trial and error. ',
      'AI wasn\'t mainstream and I certainly didn\'t know how to use it properly so everything was learned through stackoverflow or youtube. My naiveness can be seen by how the readme says to read a pdf file in the repo.'
    ],
  },
]

function App() {
  const [selectedPiece, setSelectedPiece] = useState(null)
  const [activePage, setActivePage] = useState('home')
  const [transition, setTransition] = useState(null)
  const [isDesktop, setIsDesktop] = useState(false)
  const [copiedContact, setCopiedContact] = useState(null)
  const [selectedProject, setSelectedProject] = useState(null)

  const [pageHistory, setPageHistory] = useState([])
  const previous = pageHistory.at(-1)

  function navigate(page) {
    setPageHistory((history) => [...history, { page: activePage, project: selectedProject }])
    setActivePage(page)
  }

  function goBack() {
    setPageHistory((history) => history.slice(0, -1))
    setSelectedProject(previous.project)
    setActivePage(previous.page)
  }

  function returnToBoard() {
    setPageHistory([])
    setSelectedProject(null)
    setActivePage('home')
  }

  const backNavigation = (
    <nav className="back-navigation" aria-label="Back navigation">
      {previous && (
        <button className="back-button" onClick={goBack} type="button">
          <span aria-hidden="true">&larr;</span> Back to {previous.page === 'project-detail'
            ? previous.project.cardTitle
            : pageTitles[previous.page]}
        </button>
      )}
      <button className="back-button" onClick={returnToBoard} type="button">
        <span aria-hidden="true">&larr;</span> Back to board
      </button>
    </nav>
  )

  function changeProject(direction) {
    setSelectedProject((current) => {
      const index = projectCards.indexOf(current)
      return projectCards[(index + direction + projectCards.length) % projectCards.length]
    })
  }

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
          {backNavigation}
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
                hardware and software engineering (check out my{' '}
                <a
                  className="about-projects-link"
                  href="#projects"
                  onClick={(event) => {
                    event.preventDefault()
                    navigate('projects')
                  }}
                >
                  projects
                </a>
                ), and an interest in embedded systems, and am wanting to learn more about and work with semiconductors as well (namely chip architecture and design). I enjoy working
                with technology, and learning more things about it. I hope to one day make somewhat an impact in society with the
                skills and knowledge I gather.
              </p>
              <div className="about-facts">
                <article className="about-fact">
                  <span className="fact-label">University</span>
                  <h3>Texas A&amp;M, College Station</h3>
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
          {backNavigation}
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
                Working on the LOKI (recently renamed, might appear as AGS8 someplaces) CubeSat electrical power subsystem,
                designing and integrating spacecraft power distribution from the
                International Space Station.
              </p>
              <ul>
                <li>Manage a 60 W power budget and distribute power across four spacecraft subsystems.</li>
                <li>Translate system requirements into circuit, PCB, battery-management, and interface design considerations.</li>
                <li>Develop and simulate circuits with Altium Designer</li>
                <li>Support verification, validation, hardware integration, and debugging during bring-up and design reviews.</li>
                <li>More than technical concepts, working on this project has taught me how to properly work as an effective engineer and teammate, and interact with engineers of diverse backgrounds and specializations. </li>
                <li>I've also been versed in Systems Engineering concepts including design processes, how to conduct trade studies, verify and write requirements, and present work in design reviews effectively.</li>
              </ul>
            </article>
          </div>
        </section>
      ) : activePage === 'projects' ? (
        <section className="projects-page" aria-labelledby="projects-title">
          {backNavigation}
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
          <button
            className="scroll-arrow project-previous"
            type="button"
            aria-label="Previous project"
            onClick={() => changeProject(-1)}
          >
            ‹
          </button>
          <button
            className="scroll-arrow project-next"
            type="button"
            aria-label="Next project"
            onClick={() => changeProject(1)}
          >
            ›
          </button>
          <div className="project-detail-content">
            <span className="project-tag">{selectedProject.tag}</span>
            <h2 id="project-detail-title" aria-live="polite">{selectedProject.detailTitle}</h2>
            <p>{selectedProject.detailDescription}</p>
            {selectedProject.repository && (
              <a
                className="project-repository-link"
                href={`https://github.com/MananM2m/${selectedProject.repository}#readme`}
                target="_blank"
                rel="noreferrer"
              >
                GitHub
               </a>
            )}
            {selectedProject.cardTitle === 'CubeSat power architecture' && (
              <a
                className="project-repository-link"
                href="https://aggiesat.tamu.edu/ags8/"
                target="_blank"
                rel="noreferrer"
              >
                Project Page
              </a>
            )}
            {selectedProject.cardTitle === 'Banking Application' && (
              <a
                className="project-repository-link"
                href="https://github.com/MananM2m/BankAppV2"
                target="_blank"
                rel="noreferrer"
              >
                Github
              </a>
            )}
            <h3>Highlights</h3>
            <ul className="project-detail-list">
              {selectedProject.detailBullets.map((bullet, index) => (
                <li key={`${selectedProject.detailTitle}-${index}`}>
                  {typeof bullet === 'function' ? bullet(navigate) : bullet}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : activePage === 'links' ? (
        <section className="links-page" aria-label="Coursework and certifications">
          {backNavigation}
          <h2>Relevant Coursework</h2>
          <ul className="project-detail-list">
              <li>
                Data Structures and Algorithms
                <ul>
                  <li>Design and implementation of abstract data types, stacks, queues, lists, graphs, hashing, sorting and searching algorithms, with asymptotic analysis of runtime and memory efficiency</li>
                </ul>
              </li>
              <li>
                Digital Systems Design
                <ul>
                  <li>Fundamentals of combinational and sequential logic, emphasizing the design and implementation of practical digital hardware systems</li>
                </ul>
              </li>
              <li>
                Electrical Circuit Theory
                <ul>
                  <li>Analysis of resistive circuits, operational amplifiers, capacitors and inductors, AC power, sinusoidal steady-state behavior, transformers, resonance, and circuit simulation</li>
                </ul>
              </li>
              <li>
                Physics – Electricity and Magnetism
                <ul>
                  <li>Calculus-based study of electromagnetic phenomena, fundamental principles of electricity and magnetism, and engineering applications involving electric charges, electromagnetic fields, and electrical circuits</li>
                </ul>
              </li>
              <li>
                Program Design and Concepts
                <ul>
                  <li>Computational problem-solving, algorithm design, data types, object-oriented programming, encapsulation, abstraction, dynamic memory management, and robust error handling</li>
                </ul>
              </li>
              <li>
                Discrete Structures for Computing
                <ul>
                  <li>Mathematical foundations of computer science, including logic, proof techniques, set theory, relations, combinatorics, algorithm correctness and performance, and computational models such as finite state machines and Turing machines</li>
                </ul>
              </li>
              <li>
                Statistics
                <ul>
                  <li>Fundamentals of probability, probability distributions, sampling methods, descriptive statistics, statistical inference, hypothesis testing, linear regression, and analysis of variance (ANOVA)</li>
                </ul>
              </li>
              <li>
                Differential Equations
                <ul>
                  <li>Analytical methods for solving ordinary differential equations, including power series solutions, Laplace transforms, and systems of differential equations</li>
                </ul>
              </li>
              <li>
                Calculus I, II, and III
                <ul>
                  <li>Limits, continuity, differentiation, integration, and applications involving optimization and rates of change</li>
                  <li>Advanced integration techniques, applications involving area, volume and work, improper integrals, numerical integration, and infinite, power, and Taylor series</li>
                  <li>Multivariable and vector calculus, including partial and directional differentiation, gradients, multiple integration, line and surface integrals, and Green’s and Stokes’ theorems</li>
                </ul>
              </li>
              <li>
                Physics – Newtonian Mechanics
                <ul>
                  <li>Calculus-based introduction to Newtonian mechanics, emphasizing the application of physical laws of motion to scientific and engineering problems</li>
                </ul>
              </li>
            </ul>
          <h2>Certifications</h2>
          <ul className="project-detail-list">
            <li>
              CompTIA Security+ CE
              <ul>
                <li>Earned 2025</li>
                <li>Expires 2028</li>
              </ul>
            </li>
            <li>
              IT specialist - Java (Certiport)
              <ul>
                <li>Earned 2024</li>
              </ul>
            </li>
            <li>
              OSHA 10
              <ul>
                <li>Earned 2025</li>
              </ul>
            </li>
          </ul>
        </section>
      ) : activePage === 'info' ? (
        <section className="links-page" aria-label="What’s this?">
          {backNavigation}
          <h2>What's this?</h2>
          <ul className="project-detail-list">
            <li>I created this website to showcase my projects and accomplishments as well as serve as a 
              companion to my resume for recruiters. Resumes are too short and I can't go into extensive detail
              about things, which is what I use this for. This is also a creative place that I get to customize and
              create however I choose. 
            </li>
            <li>This website was built using React and JavaScript. It uses Vite as the development and build tool. CSS handles layouts, animations, and other styling and React hooks manage the interactive buttons, page transitions, and navigation.</li>
            <li>Yes, a lot of site functionality is written by AI. It's no longer practical to handwrite code
              when such tools are available. However, the design, ideas, and words on every page are original. </li>
          </ul>
          <h2>Why a chessboard?</h2>
          <ul className="project-detail-list">
            <li>Chess is one of my strongest and oldest passions. My first ever experience with coding was trying to create a chess engine in Scratch. That obviously didn't work out but it introduced me to programming. Things like chess, which are seemingly such perfect creations is what inspires me to create things of my own. The innate nature of Engineering is creating, which is where my interest in it comes from at a very foundational level.</li>
            <li>If you like this design, feel free to use any part, animation, or design element yourself. You can even go ahead and copy the entire site and put your own information :) The source code and extensive instructions for customization can be found on my Github.</li>
            <li>A much more complicated chess engine is the current project I'm working on, it'll come on this page soon!</li>
          </ul>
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
                        piece.title === 'Coursework and certifications' ||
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
                                  : piece.title === 'Coursework and certifications'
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
