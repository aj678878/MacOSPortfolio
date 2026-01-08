import { useEffect } from 'react'
import Desktop from './components/Desktop/Desktop'
import MenuBar from './components/MenuBar/MenuBar'
import Dock from './components/Dock/Dock'
import WindowManager from './components/Window/WindowManager'

function App() {
  useEffect(() => {
    // Prevent default browser behaviors
    const handleContextMenu = (e) => e.preventDefault()
    document.addEventListener('contextmenu', handleContextMenu)
    return () => document.removeEventListener('contextmenu', handleContextMenu)
  }, [])

  return (
    <div className="relative w-full h-full overflow-hidden bg-macos-bg">
      {/* Wallpaper */}
      <div 
        className="absolute inset-0 bg-gradient-to-br from-gray-900 via-slate-800 to-zinc-900"
        style={{
          backgroundImage: `
            radial-gradient(ellipse at 20% 80%, rgba(30, 41, 59, 0.8) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 20%, rgba(51, 65, 85, 0.6) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, rgba(15, 23, 42, 0.9) 0%, transparent 70%)
          `
        }}
      />
      
      {/* Menu Bar */}
      <MenuBar />
      
      {/* Desktop Surface */}
      <Desktop />
      
      {/* Window Manager */}
      <WindowManager />
      
      {/* Dock */}
      <Dock />
    </div>
  )
}

export default App
