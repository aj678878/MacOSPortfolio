import { useState, memo } from 'react'

const TrafficLights = memo(({ onClose, onMinimize, onMaximize, isMaximized }) => {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className="flex items-center gap-2"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Close */}
      <button
        onClick={(e) => {
          e.stopPropagation()
          onClose()
        }}
        className="w-3 h-3 rounded-full bg-macos-red flex items-center justify-center transition-all hover:brightness-90"
      >
        {isHovered && (
          <svg className="w-2 h-2" viewBox="0 0 10 10" fill="none">
            <path
              d="M2 2L8 8M8 2L2 8"
              stroke="rgba(0,0,0,0.5)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        )}
      </button>

      {/* Minimize */}
      <button
        onClick={(e) => {
          e.stopPropagation()
          onMinimize()
        }}
        className="w-3 h-3 rounded-full bg-macos-yellow flex items-center justify-center transition-all hover:brightness-90"
      >
        {isHovered && (
          <svg className="w-2 h-2" viewBox="0 0 10 10" fill="none">
            <path
              d="M2 5H8"
              stroke="rgba(0,0,0,0.5)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        )}
      </button>

      {/* Maximize */}
      <button
        onClick={(e) => {
          e.stopPropagation()
          onMaximize()
        }}
        className="w-3 h-3 rounded-full bg-macos-green flex items-center justify-center transition-all hover:brightness-90"
      >
        {isHovered && (
          <svg className="w-2 h-2" viewBox="0 0 10 10" fill="none">
            {isMaximized ? (
              // Restore icon
              <path
                d="M3 3L7 7M3 7L7 3"
                stroke="rgba(0,0,0,0.5)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            ) : (
              // Maximize icon
              <>
                <path
                  d="M2 4L5 1L8 4"
                  stroke="rgba(0,0,0,0.5)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M2 6L5 9L8 6"
                  stroke="rgba(0,0,0,0.5)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </>
            )}
          </svg>
        )}
      </button>
    </div>
  )
})

TrafficLights.displayName = 'TrafficLights'

export default TrafficLights
