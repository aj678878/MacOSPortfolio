import { useRef, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Draggable from 'react-draggable'
import TrafficLights from './TrafficLights'
import { useWindowStore } from '../../stores/windowStore'

const Window = ({ id, app, title, position, size, isMinimized, isMaximized, zIndex, children }) => {
  const nodeRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)
  const { closeWindow, minimizeWindow, maximizeWindow, focusWindow, updateWindowPosition } = useWindowStore()

  const handleDragStart = () => {
    setIsDragging(true)
    focusWindow(id)
  }

  const handleDragStop = (e, data) => {
    setIsDragging(false)
    updateWindowPosition(id, { x: data.x, y: data.y })
  }

  const handleWindowClick = (e) => {
    e.stopPropagation()
    focusWindow(id)
  }

  if (isMinimized) {
    return null
  }

  const windowStyle = isMaximized
    ? {
        position: 'fixed',
        top: 28, // Below menu bar
        left: 0,
        right: 0,
        bottom: 80, // Above dock
        width: 'auto',
        height: 'auto',
        zIndex,
      }
    : {
        width: size.width,
        height: size.height,
        zIndex,
      }

  const content = (
    <motion.div
      ref={nodeRef}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.8, opacity: 0 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className={`
        absolute flex flex-col bg-macos-surface rounded-xl overflow-hidden
        shadow-2xl border border-white/10 pointer-events-auto
        ${isDragging ? 'cursor-grabbing' : ''}
      `}
      style={windowStyle}
      onClick={handleWindowClick}
    >
      {/* Title Bar */}
      <div
        className="window-titlebar flex items-center h-12 px-4 bg-macos-surface-light/50 border-b border-white/5 cursor-grab active:cursor-grabbing"
      >
        <TrafficLights
          onClose={() => closeWindow(id)}
          onMinimize={() => minimizeWindow(id)}
          onMaximize={() => maximizeWindow(id)}
          isMaximized={isMaximized}
        />
        <div className="flex-1 text-center text-sm text-gray-300 font-medium select-none">
          {title}
        </div>
        <div className="w-16" /> {/* Spacer for symmetry */}
      </div>

      {/* Window Content */}
      <div className="flex-1 overflow-auto bg-macos-bg">
        {children}
      </div>
    </motion.div>
  )

  if (isMaximized) {
    return <AnimatePresence mode="wait">{content}</AnimatePresence>
  }

  return (
    <Draggable
      nodeRef={nodeRef}
      handle=".window-titlebar"
      position={position}
      onStart={handleDragStart}
      onStop={handleDragStop}
      bounds="parent"
    >
      {content}
    </Draggable>
  )
}

export default Window
