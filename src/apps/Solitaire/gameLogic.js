// Card suits and values
export const SUITS = ['hearts', 'diamonds', 'clubs', 'spades']
export const VALUES = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K']

export const isRed = (suit) => suit === 'hearts' || suit === 'diamonds'
export const isBlack = (suit) => suit === 'clubs' || suit === 'spades'

export const getValueIndex = (value) => VALUES.indexOf(value)

// Create a fresh deck
export const createDeck = () => {
  const deck = []
  for (const suit of SUITS) {
    for (const value of VALUES) {
      deck.push({
        id: `${value}-${suit}`,
        suit,
        value,
        faceUp: false,
      })
    }
  }
  return deck
}

// Shuffle deck using Fisher-Yates
export const shuffleDeck = (deck) => {
  const shuffled = [...deck]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

// Initialize game state
export const initializeGame = () => {
  const deck = shuffleDeck(createDeck())
  
  // Create 7 tableau piles
  const tableau = []
  let cardIndex = 0
  
  for (let i = 0; i < 7; i++) {
    const pile = []
    for (let j = 0; j <= i; j++) {
      const card = { ...deck[cardIndex], faceUp: j === i }
      pile.push(card)
      cardIndex++
    }
    tableau.push(pile)
  }
  
  // Remaining cards go to stock
  const stock = deck.slice(cardIndex).map(card => ({ ...card, faceUp: false }))
  
  // Empty foundations (one for each suit)
  const foundations = [[], [], [], []]
  
  // Empty waste pile
  const waste = []
  
  return {
    tableau,
    foundations,
    stock,
    waste,
    moves: 0,
    startTime: Date.now(),
  }
}

// Check if a card can be placed on a tableau pile
export const canPlaceOnTableau = (card, pile) => {
  if (pile.length === 0) {
    return card.value === 'K'
  }
  
  const topCard = pile[pile.length - 1]
  if (!topCard.faceUp) return false
  
  const cardValueIndex = getValueIndex(card.value)
  const topCardValueIndex = getValueIndex(topCard.value)
  
  // Card must be one less in value
  if (cardValueIndex !== topCardValueIndex - 1) return false
  
  // Colors must alternate
  const cardIsRed = isRed(card.suit)
  const topCardIsRed = isRed(topCard.suit)
  
  return cardIsRed !== topCardIsRed
}

// Check if a card can be placed on a foundation
export const canPlaceOnFoundation = (card, foundation) => {
  if (foundation.length === 0) {
    return card.value === 'A'
  }
  
  const topCard = foundation[foundation.length - 1]
  
  // Must be same suit
  if (card.suit !== topCard.suit) return false
  
  // Must be next value
  const cardValueIndex = getValueIndex(card.value)
  const topCardValueIndex = getValueIndex(topCard.value)
  
  return cardValueIndex === topCardValueIndex + 1
}

// Check for win condition
export const checkWin = (foundations) => {
  return foundations.every(foundation => foundation.length === 13)
}

// Get card color for display
export const getCardColor = (suit) => {
  return isRed(suit) ? '#E53935' : '#1a1a1a'
}

// Get suit symbol
export const getSuitSymbol = (suit) => {
  const symbols = {
    hearts: '♥',
    diamonds: '♦',
    clubs: '♣',
    spades: '♠',
  }
  return symbols[suit]
}
