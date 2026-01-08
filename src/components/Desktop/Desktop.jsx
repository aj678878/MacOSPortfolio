import { useState, useRef } from 'react'
import DesktopIcon from './DesktopIcon'
import { useWindowStore } from '../../stores/windowStore'
import { fileSystem } from '../../data/fileSystem'

const desktopIcons = [
  { id: 'readme', name: 'readme.md', type: 'file', icon: 'markdown', path: '/Desktop/readme.md' },
  { id: 'demo', name: 'demo', type: 'folder', icon: 'folder', path: '/Desktop/demo' },
  { id: 'projects', name: 'projects', type: 'folder', icon: 'folder', path: '/Desktop/projects' },
  { id: 'system', name: 'system', type: 'folder', icon: 'folder-system', path: '/Desktop/system' },
  { id: 'resume', name: 'resume.pdf', type: 'file', icon: 'pdf', path: '/Desktop/resume.pdf' },
  { id: 'trash', name: 'trash', type: 'folder', icon: 'trash', path: '/Desktop/trash' },
]

const Desktop = () => {
  const [selectedIcon, setSelectedIcon] = useState(null)
  const openWindow = useWindowStore((state) => state.openWindow)
  const desktopRef = useRef(null)

  const handleIconClick = (id) => {
    setSelectedIcon(id)
  }

  const handleIconDoubleClick = (icon) => {
    if (icon.type === 'folder') {
      openWindow('finder', icon.name, { data: { path: icon.path } })
    } else if (icon.icon === 'pdf') {
      openWindow('resume', 'Resume')
    } else if (icon.icon === 'markdown') {
      // Find the file content
      const file = fileSystem.children.find((c) => c.name === icon.name)
      openWindow('markdown', icon.name, { data: { content: file?.content, title: icon.name } })
    }
  }

  const handleDesktopClick = (e) => {
    if (e.target === desktopRef.current) {
      setSelectedIcon(null)
    }
  }

  // Position icons in a grid on the right side
  const getIconPosition = (index) => {
    const cols = 1
    const row = index % 6
    const col = Math.floor(index / 6)
    return {
      top: 50 + row * 100,
      right: 30 + col * 100,
    }
  }

  return (
    <div
      ref={desktopRef}
      className="absolute inset-0 pt-7 pb-20 z-0"
      onClick={handleDesktopClick}
    >
      {desktopIcons.map((icon, index) => {
        const position = getIconPosition(index)
        return (
          <DesktopIcon
            key={icon.id}
            icon={icon}
            isSelected={selectedIcon === icon.id}
            onClick={() => handleIconClick(icon.id)}
            onDoubleClick={() => handleIconDoubleClick(icon)}
            style={{
              position: 'absolute',
              top: position.top,
              right: position.right,
            }}
          />
        )
      })}
    </div>
  )
}

export default Desktop
