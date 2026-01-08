import { useState } from 'react'
import { motion } from 'framer-motion'
import DockIcon from './DockIcon'
import { useWindowStore } from '../../stores/windowStore'
import { useDockStore } from '../../stores/dockStore'

const Dock = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const { windows, openWindow, restoreWindow } = useWindowStore()
  const { dockItems, bouncingApp, setBouncing } = useDockStore()

  const handleIconClick = (item) => {
    // Check if there's a minimized window for this app
    const minimizedWindow = windows.find((w) => w.app === item.id && w.isMinimized)
    
    if (minimizedWindow) {
      restoreWindow(minimizedWindow.id)
      return
    }

    // Check if app is already open
    const existingWindow = windows.find((w) => w.app === item.id && !w.isMinimized)
    if (existingWindow) {
      useWindowStore.getState().focusWindow(existingWindow.id)
      return
    }

    // Open new window
    setBouncing(item.id)
    
    switch (item.id) {
      case 'finder':
        openWindow('finder', 'Finder', { data: { path: '/Desktop' } })
        break
      case 'terminal':
        openWindow('terminal', 'Terminal')
        break
      case 'projects':
        openWindow('finder', 'Projects', { data: { path: '/Desktop/projects' } })
        break
      case 'email':
        openWindow('email', 'Mail')
        break
      case 'youtube':
        openWindow('youtube', 'YouTube')
        break
      case 'resume':
        openWindow('resume', 'Resume')
        break
      case 'solitaire':
        openWindow('solitaire', 'Solitaire')
        break
      default:
        break
    }
  }

  const getScale = (index) => {
    if (hoveredIndex === null) return 1
    const distance = Math.abs(index - hoveredIndex)
    if (distance === 0) return 1.5
    if (distance === 1) return 1.25
    if (distance === 2) return 1.1
    return 1
  }

  const isAppOpen = (appId) => {
    return windows.some((w) => w.app === appId)
  }

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-3 left-1/2 transform -translate-x-1/2 z-[9998]"
    >
      <div
        className="flex items-end gap-1 px-3 py-2 bg-white/10 backdrop-blur-macos rounded-2xl border border-white/20"
        onMouseLeave={() => setHoveredIndex(null)}
      >
        {dockItems.map((item, index) => (
          <DockIcon
            key={item.id}
            item={item}
            scale={getScale(index)}
            isOpen={isAppOpen(item.id)}
            isBouncing={bouncingApp === item.id}
            onMouseEnter={() => setHoveredIndex(index)}
            onClick={() => handleIconClick(item)}
          />
        ))}
      </div>
    </motion.div>
  )
}

export default Dock
