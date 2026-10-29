import { useState } from 'react'
import bishopImage from './assets/Chess_bdt45.svg'
import brilliantIcon from './assets/brilliant!.png'
import flagImage from './assets/flag.png'
import gmSymbol from './assets/gm_symbol.png'
import kingImage from './assets/Chess_kdt45.svg'
import knightImage from './assets/Chess_ndt45.svg'
import pawnImage from './assets/Chess_pdt45.svg'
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
  const pieceAtSquare = new Map(pieces.map((piece) => [piece.square, piece]))

  return (
    <main className="home" aria-label="Personal portfolio home">
      <header className="identity">
        <h1>Manan Mishra</h1>
        <img className="gm-symbol" src={gmSymbol} alt="Grandmaster" />
        <img className="flag-symbol" src={flagImage} alt="United States flag" />
      </header>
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
                  onClick={() => setSelectedPiece(selectedPiece === piece.title ? null : piece.title)}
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
      <p className="desktop-note">This page is meant to be viewed on a desktop for the best experience</p>
    </main>
  )
}

export default App
