import { useState, useEffect, useCallback } from 'react'
import Card from './Card'
import { 
  initializeGame, 
  canPlaceOnTableau, 
  canPlaceOnFoundation, 
  checkWin,
  getSuitSymbol,
  SUITS 
} from './gameLogic'

const Solitaire = ({ windowId }) => {
  const [gameState, setGameState] = useState(initializeGame)
  const [selectedCard, setSelectedCard] = useState(null)
  const [selectedSource, setSelectedSource] = useState(null)
  const [timer, setTimer] = useState(0)
  const [isWon, setIsWon] = useState(false)

  // Timer effect
  useEffect(() => {
    if (isWon) return
    const interval = setInterval(() => {
      setTimer(Math.floor((Date.now() - gameState.startTime) / 1000))
    }, 1000)
    return () => clearInterval(interval)
  }, [gameState.startTime, isWon])

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handleNewGame = () => {
    setGameState(initializeGame())
    setSelectedCard(null)
    setSelectedSource(null)
    setIsWon(false)
  }

  // Draw from stock
  const handleStockClick = () => {
    if (gameState.stock.length === 0) {
      // Reset stock from waste
      setGameState(prev => ({
        ...prev,
        stock: prev.waste.map(c => ({ ...c, faceUp: false })).reverse(),
        waste: [],
      }))
    } else {
      // Draw card to waste
      const card = { ...gameState.stock[gameState.stock.length - 1], faceUp: true }
      setGameState(prev => ({
        ...prev,
        stock: prev.stock.slice(0, -1),
        waste: [...prev.waste, card],
        moves: prev.moves + 1,
      }))
    }
    setSelectedCard(null)
    setSelectedSource(null)
  }

  // Handle card selection
  const handleCardClick = (card, source, sourceIndex) => {
    if (!card.faceUp) {
      // Flip face-down card in tableau
      if (source === 'tableau') {
        const pile = gameState.tableau[sourceIndex]
        if (pile[pile.length - 1]?.id === card.id) {
          setGameState(prev => {
            const newTableau = [...prev.tableau]
            const newPile = [...newTableau[sourceIndex]]
            newPile[newPile.length - 1] = { ...card, faceUp: true }
            newTableau[sourceIndex] = newPile
            return { ...prev, tableau: newTableau }
          })
        }
      }
      return
    }

    // If clicking same card, deselect
    if (selectedCard?.id === card.id) {
      setSelectedCard(null)
      setSelectedSource(null)
      return
    }

    // If no card selected, select this one
    if (!selectedCard) {
      setSelectedCard(card)
      setSelectedSource({ type: source, index: sourceIndex })
      return
    }

    // Try to move selected card
    if (source === 'tableau') {
      tryMoveToTableau(sourceIndex)
    } else if (source === 'foundation') {
      // Can't move to foundation by clicking another foundation
      setSelectedCard(card)
      setSelectedSource({ type: source, index: sourceIndex })
    }
  }

  // Try to move card to tableau
  const tryMoveToTableau = (targetIndex) => {
    if (!selectedCard || !selectedSource) return

    const targetPile = gameState.tableau[targetIndex]
    
    if (!canPlaceOnTableau(selectedCard, targetPile)) {
      setSelectedCard(null)
      setSelectedSource(null)
      return
    }

    moveCard(targetIndex, 'tableau')
  }

  // Try to move card to foundation
  const tryMoveToFoundation = (foundationIndex) => {
    if (!selectedCard || !selectedSource) return

    const foundation = gameState.foundations[foundationIndex]
    
    if (!canPlaceOnFoundation(selectedCard, foundation)) {
      return
    }

    moveCard(foundationIndex, 'foundation')
  }

  // Handle empty pile click
  const handleEmptyPileClick = (type, index) => {
    if (!selectedCard || !selectedSource) return

    if (type === 'tableau') {
      tryMoveToTableau(index)
    } else if (type === 'foundation') {
      tryMoveToFoundation(index)
    }
  }

  // Move card to destination
  const moveCard = (destIndex, destType) => {
    setGameState(prev => {
      const newState = { ...prev, moves: prev.moves + 1 }
      let cardsToMove = []

      // Remove from source
      if (selectedSource.type === 'waste') {
        newState.waste = prev.waste.slice(0, -1)
        cardsToMove = [selectedCard]
      } else if (selectedSource.type === 'tableau') {
        const sourcePile = [...prev.tableau[selectedSource.index]]
        const cardIndex = sourcePile.findIndex(c => c.id === selectedCard.id)
        cardsToMove = sourcePile.splice(cardIndex)
        newState.tableau = [...prev.tableau]
        newState.tableau[selectedSource.index] = sourcePile
      } else if (selectedSource.type === 'foundation') {
        newState.foundations = [...prev.foundations]
        newState.foundations[selectedSource.index] = prev.foundations[selectedSource.index].slice(0, -1)
        cardsToMove = [selectedCard]
      }

      // Add to destination
      if (destType === 'tableau') {
        newState.tableau = newState.tableau || [...prev.tableau]
        newState.tableau[destIndex] = [...(newState.tableau[destIndex] || prev.tableau[destIndex]), ...cardsToMove]
      } else if (destType === 'foundation') {
        newState.foundations = newState.foundations || [...prev.foundations]
        newState.foundations[destIndex] = [...(newState.foundations[destIndex] || prev.foundations[destIndex]), ...cardsToMove]
        
        // Check win
        if (checkWin(newState.foundations)) {
          setIsWon(true)
        }
      }

      return newState
    })

    setSelectedCard(null)
    setSelectedSource(null)
  }

  // Auto-move to foundation on double click
  const handleDoubleClick = (card, source, sourceIndex) => {
    if (!card.faceUp) return

    // Find valid foundation
    for (let i = 0; i < 4; i++) {
      if (canPlaceOnFoundation(card, gameState.foundations[i])) {
        setSelectedCard(card)
        setSelectedSource({ type: source, index: sourceIndex })
        setTimeout(() => moveCard(i, 'foundation'), 0)
        return
      }
    }
  }

  return (
    <div className="h-full flex flex-col bg-green-900 select-none">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-green-950/50">
        <div className="flex items-center gap-4">
          <button
            onClick={handleNewGame}
            className="px-3 py-1 bg-green-700 hover:bg-green-600 rounded text-sm text-white transition-colors"
          >
            New Game
          </button>
        </div>
        <div className="flex items-center gap-6 text-white text-sm">
          <div>Moves: {gameState.moves}</div>
          <div>Time: {formatTime(timer)}</div>
        </div>
      </div>

      {/* Game Area */}
      <div className="flex-1 p-4 overflow-auto">
        {/* Top row: Stock, Waste, and Foundations */}
        <div className="flex justify-between mb-6">
          {/* Stock and Waste */}
          <div className="flex gap-3">
            {/* Stock */}
            <div onClick={handleStockClick} className="cursor-pointer">
              {gameState.stock.length > 0 ? (
                <Card card={gameState.stock[gameState.stock.length - 1]} />
              ) : (
                <div className="w-16 h-24 rounded-lg border-2 border-dashed border-white/30 flex items-center justify-center text-white/50 text-2xl">
                  ↻
                </div>
              )}
            </div>

            {/* Waste */}
            <div>
              {gameState.waste.length > 0 ? (
                <Card
                  card={gameState.waste[gameState.waste.length - 1]}
                  onClick={(card) => handleCardClick(card, 'waste', 0)}
                  onDoubleClick={(card) => handleDoubleClick(card, 'waste', 0)}
                />
              ) : (
                <Card card={null} />
              )}
            </div>
          </div>

          {/* Foundations */}
          <div className="flex gap-3">
            {gameState.foundations.map((foundation, i) => (
              <div
                key={i}
                onClick={() => handleEmptyPileClick('foundation', i)}
                className="cursor-pointer"
              >
                {foundation.length > 0 ? (
                  <Card
                    card={foundation[foundation.length - 1]}
                    onClick={(card) => handleCardClick(card, 'foundation', i)}
                  />
                ) : (
                  <div className="w-16 h-24 rounded-lg border-2 border-dashed border-white/30 flex items-center justify-center text-white/30 text-xl">
                    {getSuitSymbol(SUITS[i])}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Tableau */}
        <div className="flex gap-3 justify-center">
          {gameState.tableau.map((pile, pileIndex) => (
            <div
              key={pileIndex}
              className="relative w-16"
              style={{ minHeight: '300px' }}
              onClick={() => pile.length === 0 && handleEmptyPileClick('tableau', pileIndex)}
            >
              {pile.length === 0 ? (
                <div className="w-16 h-24 rounded-lg border-2 border-dashed border-white/20 bg-white/5" />
              ) : (
                pile.map((card, cardIndex) => (
                  <div
                    key={card.id}
                    style={{
                      position: 'absolute',
                      top: cardIndex * (card.faceUp ? 25 : 10),
                      zIndex: cardIndex,
                    }}
                  >
                    <Card
                      card={card}
                      onClick={(c) => handleCardClick(c, 'tableau', pileIndex)}
                      onDoubleClick={(c) => handleDoubleClick(c, 'tableau', pileIndex)}
                      isDragging={selectedCard?.id === card.id}
                    />
                  </div>
                ))
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Win Modal */}
      {isWon && (
        <div className="absolute inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-macos-surface rounded-xl p-8 text-center">
            <h2 className="text-2xl font-bold text-white mb-2">🎉 Congratulations!</h2>
            <p className="text-gray-300 mb-4">
              You won in {gameState.moves} moves and {formatTime(timer)}!
            </p>
            <button
              onClick={handleNewGame}
              className="px-6 py-2 bg-macos-accent hover:bg-macos-accent/80 text-white rounded-lg transition-colors"
            >
              Play Again
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Solitaire
