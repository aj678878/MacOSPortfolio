import { create } from 'zustand'

export const useDockStore = create((set, get) => ({
  bouncingApp: null,
  
  dockItems: [
    { id: 'finder', name: 'Finder', icon: 'finder' },
    { id: 'terminal', name: 'Terminal', icon: 'terminal' },
    { id: 'projects', name: 'Projects', icon: 'folder' },
    { id: 'email', name: 'Email', icon: 'email' },
    { id: 'youtube', name: 'YouTube', icon: 'youtube' },
    { id: 'resume', name: 'Resume', icon: 'resume' },
    { id: 'solitaire', name: 'Solitaire', icon: 'solitaire' },
  ],

  setBouncing: (appId) => {
    set({ bouncingApp: appId })
    setTimeout(() => {
      set({ bouncingApp: null })
    }, 500)
  },

  isAppOpen: (appId, windows) => {
    return windows.some((w) => w.app === appId && !w.isMinimized)
  },

  getMinimizedCount: (appId, windows) => {
    return windows.filter((w) => w.app === appId && w.isMinimized).length
  },
}))
