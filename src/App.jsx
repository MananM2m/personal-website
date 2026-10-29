import { useEffect, useState } from 'react'
import bishopImage from './assets/Chess_bdt45.svg'
import brilliantIcon from './assets/brilliant!.png'
import flagImage from './assets/flag.png'
import gmSymbol from './assets/gm_symbol.png'
import kingImage from './assets/Chess_kdt45.svg'
import knightImage from './assets/Chess_ndt45.svg'
import pawnImage from './assets/Chess_pdt45.svg'
import profileImage from './assets/pfp.png'
import queenImage from './assets/Chess_qdt45.svg'
import './App.css'

const pieces = [
  { square: 10, image: kingImage, title: 'About me', tone: 'light' },
  { square: 18, image: queenImage, title: "Work I've done", tone: 'dark' },
  { square: 26, image: knightImage, title: "Projects I've made", tone: 'light' },
  { square: 34, image: bishopImage, title: 'My links', tone: 'dark' },
  { square: 42, image: pawnImage, title: "What's this?", tone: 'light' },
]

function App() {
  const [selectedPiece, setSelectedPiece] = useState(null)
  const [activePage, setActivePage] = useState('home')
  const [transition, setTransition] = useState(null)
  const pieceAtSquare = new Map(pieces.map((piece) => [piece.square, piece]))

  useEffect(() => {
    if (!transition) return undefined

    const timer = window.setTimeout(() => {
      setActivePage(transition.destination)
      setTransition(null)
    }, 520)

    return () => window.clearTimeout(timer)
  }, [transition])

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
            <img className="about-photo" src={profileImage} alt="Manan Mishra" />
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean vitae
              justo sed urna consequat facilisis. Donec at neque non metus viverra
              consequat. Integer euismod, lorem in tincidunt feugiat, justo erat
              malesuada nibh, sit amet posuere mi lacus at sem. Curabitur a
              pellentesque lectus. Praesent vitae lectus sed erat volutpat
              tincidunt.
            </p>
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
                      if (piece.title === 'About me' || piece.title === "Work I've done") {
                        setTransition({
                          destination: piece.title === 'About me' ? 'about' : 'work',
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
