import { useState, memo } from 'react'
import Icons from '../../components/Icons/Icons'

const FileGrid = memo(({ items, currentPath, viewMode, onFileOpen, isSearchResult }) => {
  const [selectedItem, setSelectedItem] = useState(null)

  const handleItemClick = (item) => {
    setSelectedItem(item.name)
  }

  const handleItemDoubleClick = (item) => {
    const path = isSearchResult ? item.path : `${currentPath}/${item.name}`
    onFileOpen(item, path)
  }

  if (!items || items.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        This folder is empty
      </div>
    )
  }

  if (viewMode === 'list') {
    return (
      <div className="space-y-0.5">
        {items.map((item) => (
          <div
            key={item.name}
            className={`
              flex items-center gap-3 px-3 py-2 rounded-lg cursor-default
              ${selectedItem === item.name ? 'bg-macos-accent/30' : 'hover:bg-white/5'}
            `}
            onClick={() => handleItemClick(item)}
            onDoubleClick={() => handleItemDoubleClick(item)}
          >
            <Icons name={item.icon || (item.type === 'folder' ? 'folder' : 'file')} size={20} />
            <span className="flex-1 text-sm text-white truncate">{item.name}</span>
            {isSearchResult && item.path && (
              <span className="text-xs text-gray-500 truncate max-w-[200px]">{item.path}</span>
            )}
            <span className="text-xs text-gray-500">
              {item.type === 'folder' ? 'Folder' : 'Document'}
            </span>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-4 gap-4">
      {items.map((item) => (
        <div
          key={item.name}
          className={`
            flex flex-col items-center p-3 rounded-lg cursor-default
            ${selectedItem === item.name ? 'bg-macos-accent/30' : 'hover:bg-white/5'}
          `}
          onClick={() => handleItemClick(item)}
          onDoubleClick={() => handleItemDoubleClick(item)}
        >
          <Icons name={item.icon || (item.type === 'folder' ? 'folder' : 'file')} size={64} />
          <span className="mt-2 text-sm text-white text-center truncate w-full">
            {item.name}
          </span>
        </div>
      ))}
    </div>
  )
})

FileGrid.displayName = 'FileGrid'

export default FileGrid
