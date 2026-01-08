import { memo } from 'react'
import { getCardColor, getSuitSymbol } from './gameLogic'

const Card = memo(({ card, onClick, onDragStart, onDragEnd, isDragging, style, stackOffset = 0 }) => {
  if (!card) {
    return (
      <div 
        className="w-16 h-24 rounded-lg border-2 border-dashed border-white/20 bg-white/5"
        style={style}
      />
    )
  }

  const handleDragStart = (e) => {
    if (!card.faceUp) {
      e.preventDefault()
      return
    }
    e.dataTransfer.setData('text/plain', JSON.stringify(card))
    e.dataTransfer.effectAllowed = 'move'
    onDragStart?.(card)
  }

  const handleDragEnd = () => {
    onDragEnd?.()
  }

  if (!card.faceUp) {
    return (
      <div
        className={`
          w-16 h-24 rounded-lg cursor-pointer select-none
          bg-gradient-to-br from-blue-600 to-blue-800
          border border-blue-500/50
          shadow-md hover:shadow-lg transition-shadow
          ${isDragging ? 'opacity-50' : ''}
        `}
        style={style}
        onClick={() => onClick?.(card)}
      >
        {/* Card back pattern */}
        <div className="w-full h-full rounded-lg p-1">
          <div className="w-full h-full rounded border border-blue-400/30 flex items-center justify-center">
            <div className="w-8 h-8 rounded-full border-2 border-blue-400/50" />
          </div>
        </div>
      </div>
    )
  }

  const color = getCardColor(card.suit)
  const symbol = getSuitSymbol(card.suit)

  return (
    <div
      draggable={card.faceUp}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      className={`
        w-16 h-24 rounded-lg bg-white cursor-grab active:cursor-grabbing select-none
        shadow-md hover:shadow-lg transition-all
        ${isDragging ? 'opacity-50 scale-105' : ''}
      `}
      style={style}
      onClick={() => onClick?.(card)}
    >
      <div className="relative w-full h-full p-1">
        {/* Top left */}
        <div className="absolute top-1 left-1 flex flex-col items-center leading-none">
          <span className="text-xs font-bold" style={{ color }}>{card.value}</span>
          <span className="text-xs" style={{ color }}>{symbol}</span>
        </div>

        {/* Center */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl" style={{ color }}>{symbol}</span>
        </div>

        {/* Bottom right (rotated) */}
        <div className="absolute bottom-1 right-1 flex flex-col items-center leading-none rotate-180">
          <span className="text-xs font-bold" style={{ color }}>{card.value}</span>
          <span className="text-xs" style={{ color }}>{symbol}</span>
        </div>
      </div>
    </div>
  )
})

Card.displayName = 'Card'

export default Card
