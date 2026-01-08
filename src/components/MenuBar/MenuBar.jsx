import { useState, useEffect } from 'react'
import { useWindowStore } from '../../stores/windowStore'

const MenuBar = () => {
  const [time, setTime] = useState(new Date())
  const activeWindow = useWindowStore((state) => {
    const windows = state.windows
    const activeId = state.activeWindowId
    return windows.find((w) => w.id === activeId && !w.isMinimized)
  })

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    })
  }

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    })
  }

  return (
    <div className="fixed top-0 left-0 right-0 h-7 bg-black/50 backdrop-blur-macos z-[9999] flex items-center justify-between px-4 text-sm">
      {/* Left - Name */}
      <div className="flex items-center gap-4">
        <span className="font-semibold text-white">Akash Jain</span>
        {activeWindow && (
          <span className="text-gray-300">{activeWindow.title}</span>
        )}
      </div>

      {/* Center - Active App Name (hidden on small screens) */}
      <div className="absolute left-1/2 transform -translate-x-1/2 hidden md:block">
        <span className="text-gray-300 text-xs">
          {activeWindow ? activeWindow.app.charAt(0).toUpperCase() + activeWindow.app.slice(1) : 'Finder'}
        </span>
      </div>

      {/* Right - System Icons & Clock */}
      <div className="flex items-center gap-3">
        {/* Wi-Fi Icon */}
        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 18c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm-4.9-2.3l1.4 1.4C9.5 16.5 10.7 16 12 16s2.5.5 3.5 1.1l1.4-1.4C15.5 14.6 13.8 14 12 14s-3.5.6-4.9 1.7zm-2.8-2.8l1.4 1.4C7.3 13.1 9.5 12 12 12s4.7 1.1 6.3 2.3l1.4-1.4C17.5 11.1 14.9 10 12 10s-5.5 1.1-7.7 2.9zM1.5 10l1.4 1.4C5.1 9.6 8.4 8 12 8s6.9 1.6 9.1 3.4l1.4-1.4C19.8 7.5 16.1 6 12 6S4.2 7.5 1.5 10z"/>
        </svg>

        {/* Battery Icon */}
        <div className="flex items-center gap-1">
          <div className="w-6 h-3 border border-white/70 rounded-sm relative">
            <div className="absolute inset-0.5 bg-white/80 rounded-sm" style={{ width: '85%' }} />
          </div>
          <div className="w-0.5 h-1.5 bg-white/70 rounded-r-sm" />
        </div>

        {/* Date & Time */}
        <div className="flex items-center gap-2 text-white">
          <span>{formatDate(time)}</span>
          <span>{formatTime(time)}</span>
        </div>
      </div>
    </div>
  )
}

export default MenuBar
