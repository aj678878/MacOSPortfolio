import { memo } from 'react'
import Icons from '../../components/Icons/Icons'

const sidebarItems = [
  { id: 'desktop', name: 'Desktop', path: '/Desktop', icon: 'finder' },
  { id: 'demo', name: 'demo', path: '/Desktop/demo', icon: 'folder' },
  { id: 'projects', name: 'projects', path: '/Desktop/projects', icon: 'folder' },
  { id: 'system', name: 'system', path: '/Desktop/system', icon: 'folder-system' },
]

const Sidebar = memo(({ currentPath, onNavigate }) => {
  return (
    <div className="w-48 bg-macos-surface/30 border-r border-white/5 p-3">
      <div className="text-xs text-gray-500 uppercase tracking-wide mb-2 px-2">
        Favorites
      </div>
      <div className="space-y-0.5">
        {sidebarItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.path)}
            className={`
              w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-sm text-left
              transition-colors
              ${currentPath === item.path || currentPath.startsWith(item.path + '/')
                ? 'bg-macos-accent/20 text-white'
                : 'text-gray-300 hover:bg-white/5'
              }
            `}
          >
            <Icons name={item.icon} size={18} />
            <span className="truncate">{item.name}</span>
          </button>
        ))}
      </div>
    </div>
  )
})

Sidebar.displayName = 'Sidebar'

export default Sidebar
