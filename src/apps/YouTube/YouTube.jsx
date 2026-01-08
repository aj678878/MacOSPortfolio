const YouTube = ({ windowId }) => {
  const handleOpenYouTube = () => {
    window.open('https://www.youtube.com/watch?v=kohyH7o1kAc', '_blank')
  }

  return (
    <div className="flex flex-col h-full bg-[#0f0f0f]">
      {/* Header */}
      <div className="p-6 text-center border-b border-white/10">
        <h1 className="text-xl font-semibold text-white mb-1">
          Short Film Written by Akash Jain
        </h1>
        <p className="text-gray-400">
          Darmiyaan (YouTube)
        </p>
      </div>

      {/* Video Container */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-3xl aspect-video bg-black rounded-lg overflow-hidden shadow-2xl">
          <iframe
            src="https://www.youtube-nocookie.com/embed/kohyH7o1kAc"
            title="Darmiyaan - Short Film"
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>

      {/* Footer with actions */}
      <div className="p-4 flex justify-center gap-3 border-t border-white/10">
        <button
          onClick={handleOpenYouTube}
          className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
          </svg>
          Open on YouTube
        </button>
      </div>

      {/* Description */}
      <div className="px-6 pb-6">
        <div className="bg-white/5 rounded-lg p-4">
          <h3 className="text-white font-medium mb-2">About Darmiyaan</h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            A short film exploring themes of identity and mental health. Written and screenplay by Akash Jain.
            The film has reached over 14,000 organic viewers within 9 months of release.
          </p>
        </div>
      </div>
    </div>
  )
}

export default YouTube
