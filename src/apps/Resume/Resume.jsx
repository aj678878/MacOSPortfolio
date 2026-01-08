import { useState } from 'react'

const Resume = ({ windowId }) => {
  const [zoom, setZoom] = useState(100)
  const [pdfError, setPdfError] = useState(false)

  const handleZoomIn = () => setZoom(Math.min(zoom + 25, 200))
  const handleZoomOut = () => setZoom(Math.max(zoom - 25, 50))
  const handleDownload = () => {
    window.open('/resume.pdf', '_blank')
  }

  return (
    <div className="flex flex-col h-full bg-[#525659]">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-2 bg-macos-surface border-b border-white/10">
        <div className="flex items-center gap-2">
          {/* Zoom controls */}
          <button
            onClick={handleZoomOut}
            className="p-1.5 hover:bg-white/10 rounded transition-colors"
            title="Zoom Out"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM13 10H7" />
            </svg>
          </button>
          <span className="text-sm text-gray-300 w-12 text-center">{zoom}%</span>
          <button
            onClick={handleZoomIn}
            className="p-1.5 hover:bg-white/10 rounded transition-colors"
            title="Zoom In"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
            </svg>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 px-3 py-1.5 bg-macos-accent hover:bg-macos-accent/80 text-white rounded-md text-sm transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Download
          </button>
        </div>
      </div>

      {/* PDF Viewer */}
      <div className="flex-1 overflow-auto p-4 flex justify-center">
        {pdfError ? (
          <div className="flex flex-col items-center justify-center text-center p-8">
            <svg className="w-16 h-16 text-gray-500 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <h3 className="text-lg font-medium text-white mb-2">Resume PDF</h3>
            <p className="text-gray-400 mb-4 max-w-md">
              Place your resume.pdf file in the public folder to display it here.
            </p>
            <button
              onClick={handleDownload}
              className="px-4 py-2 bg-macos-accent hover:bg-macos-accent/80 text-white rounded-md text-sm transition-colors"
            >
              Try Opening PDF
            </button>
          </div>
        ) : (
          <div 
            className="bg-white shadow-2xl"
            style={{ 
              transform: `scale(${zoom / 100})`,
              transformOrigin: 'top center',
              transition: 'transform 0.2s ease'
            }}
          >
            <iframe
              src="/resume.pdf"
              className="w-[612px] h-[792px]"
              title="Resume"
              onError={() => setPdfError(true)}
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default Resume
