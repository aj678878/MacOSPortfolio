import { memo } from 'react'
import { useFileSystemStore } from '../../stores/fileSystemStore'

const Breadcrumbs = memo(({ path, onNavigate }) => {
  const { getBreadcrumbs, getParentPath } = useFileSystemStore()
  const breadcrumbs = getBreadcrumbs(path)
  const parentPath = getParentPath(path)

  return (
    <div className="flex items-center gap-1">
      {/* Back button */}
      <button
        onClick={() => onNavigate(parentPath)}
        disabled={path === '/Desktop'}
        className={`
          p-1 rounded hover:bg-white/10 transition-colors
          ${path === '/Desktop' ? 'opacity-30 cursor-not-allowed' : ''}
        `}
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Breadcrumb path */}
      <div className="flex items-center text-sm">
        {breadcrumbs.map((crumb, index) => (
          <div key={crumb.path} className="flex items-center">
            {index > 0 && <span className="mx-1 text-gray-500">/</span>}
            <button
              onClick={() => onNavigate(crumb.path)}
              className={`
                px-1 rounded hover:bg-white/10 transition-colors
                ${index === breadcrumbs.length - 1 ? 'text-white' : 'text-gray-400'}
              `}
            >
              {crumb.name}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
})

Breadcrumbs.displayName = 'Breadcrumbs'

export default Breadcrumbs
