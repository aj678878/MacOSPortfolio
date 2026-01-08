import { useState, useEffect } from 'react'
import Sidebar from './Sidebar'
import FileGrid from './FileGrid'
import Breadcrumbs from './Breadcrumbs'
import { useFileSystemStore } from '../../stores/fileSystemStore'
import { useWindowStore } from '../../stores/windowStore'

const Finder = ({ windowId, data }) => {
  const [currentPath, setCurrentPath] = useState(data?.path || '/Desktop')
  const [viewMode, setViewMode] = useState('grid') // 'grid' or 'list'
  const [searchQuery, setSearchQuery] = useState('')
  
  const { getNodeAtPath, searchFiles } = useFileSystemStore()
  const { openWindow } = useWindowStore()

  const currentNode = getNodeAtPath(currentPath)
  const searchResults = searchQuery ? searchFiles(searchQuery) : null

  const handleNavigate = (path) => {
    setCurrentPath(path)
    setSearchQuery('')
  }

  const handleFileOpen = (file, path) => {
    if (file.type === 'folder') {
      handleNavigate(path)
    } else if (file.name.endsWith('.pdf')) {
      openWindow('resume', 'Resume')
    } else if (file.name.endsWith('.md')) {
      openWindow('markdown', file.name, { data: { content: file.content, title: file.name } })
    }
  }

  const displayItems = searchResults || currentNode?.children || []

  return (
    <div className="flex h-full">
      {/* Sidebar */}
      <Sidebar currentPath={currentPath} onNavigate={handleNavigate} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col bg-macos-bg">
        {/* Toolbar */}
        <div className="flex items-center justify-between px-4 py-2 border-b border-white/5 bg-macos-surface/50">
          {/* Breadcrumbs */}
          <Breadcrumbs path={currentPath} onNavigate={handleNavigate} />

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Search */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-40 px-3 py-1 bg-macos-surface rounded-md text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-macos-accent"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                >
                  ×
                </button>
              )}
            </div>

            {/* View Mode Toggle */}
            <div className="flex bg-macos-surface rounded-md overflow-hidden">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 ${viewMode === 'grid' ? 'bg-macos-accent' : 'hover:bg-macos-surface-light'}`}
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 16 16">
                  <rect x="1" y="1" width="6" height="6" rx="1" />
                  <rect x="9" y="1" width="6" height="6" rx="1" />
                  <rect x="1" y="9" width="6" height="6" rx="1" />
                  <rect x="9" y="9" width="6" height="6" rx="1" />
                </svg>
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 ${viewMode === 'list' ? 'bg-macos-accent' : 'hover:bg-macos-surface-light'}`}
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 16 16">
                  <rect x="1" y="2" width="14" height="2" rx="0.5" />
                  <rect x="1" y="7" width="14" height="2" rx="0.5" />
                  <rect x="1" y="12" width="14" height="2" rx="0.5" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* File Display */}
        <div className="flex-1 overflow-auto p-4">
          {searchQuery && (
            <div className="mb-3 text-sm text-gray-400">
              {displayItems.length} result{displayItems.length !== 1 ? 's' : ''} for "{searchQuery}"
            </div>
          )}
          <FileGrid
            items={displayItems}
            currentPath={currentPath}
            viewMode={viewMode}
            onFileOpen={handleFileOpen}
            isSearchResult={!!searchQuery}
          />
        </div>
      </div>
    </div>
  )
}

export default Finder
