import { create } from 'zustand'

let windowIdCounter = 0

export const useWindowStore = create((set, get) => ({
  windows: [],
  activeWindowId: null,
  maxZIndex: 100,

  openWindow: (app, title, options = {}) => {
    const { windows, maxZIndex } = get()
    
    // Check if window for this app already exists
    const existingWindow = windows.find(w => w.app === app && !w.isMinimized)
    if (existingWindow) {
      // Bring existing window to front
      get().focusWindow(existingWindow.id)
      return existingWindow.id
    }

    const id = `window-${++windowIdCounter}`
    const newZIndex = maxZIndex + 1

    const defaultSizes = {
      finder: { width: 800, height: 500 },
      terminal: { width: 700, height: 450 },
      email: { width: 900, height: 600 },
      youtube: { width: 800, height: 550 },
      resume: { width: 800, height: 700 },
      solitaire: { width: 900, height: 700 },
      markdown: { width: 700, height: 500 },
    }

    const size = defaultSizes[app] || { width: 600, height: 400 }
    
    // Center the window with some offset
    const offsetX = (windows.length % 5) * 30
    const offsetY = (windows.length % 5) * 30

    const newWindow = {
      id,
      app,
      title,
      position: {
        x: Math.max(100, (window.innerWidth - size.width) / 2 + offsetX),
        y: Math.max(50, (window.innerHeight - size.height) / 2 - 50 + offsetY),
      },
      size,
      isMinimized: false,
      isMaximized: false,
      zIndex: newZIndex,
      data: options.data || null,
    }

    set({
      windows: [...windows, newWindow],
      activeWindowId: id,
      maxZIndex: newZIndex,
    })

    return id
  },

  closeWindow: (id) => {
    set((state) => ({
      windows: state.windows.filter((w) => w.id !== id),
      activeWindowId: state.activeWindowId === id ? null : state.activeWindowId,
    }))
  },

  minimizeWindow: (id) => {
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === id ? { ...w, isMinimized: true } : w
      ),
      activeWindowId: state.activeWindowId === id ? null : state.activeWindowId,
    }))
  },

  restoreWindow: (id) => {
    const { maxZIndex } = get()
    const newZIndex = maxZIndex + 1
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === id ? { ...w, isMinimized: false, zIndex: newZIndex } : w
      ),
      activeWindowId: id,
      maxZIndex: newZIndex,
    }))
  },

  maximizeWindow: (id) => {
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === id ? { ...w, isMaximized: !w.isMaximized } : w
      ),
    }))
  },

  focusWindow: (id) => {
    const { maxZIndex, windows } = get()
    const win = windows.find((w) => w.id === id)
    if (!win || win.zIndex === maxZIndex) return

    const newZIndex = maxZIndex + 1
    set({
      windows: windows.map((w) =>
        w.id === id ? { ...w, zIndex: newZIndex } : w
      ),
      activeWindowId: id,
      maxZIndex: newZIndex,
    })
  },

  updateWindowPosition: (id, position) => {
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === id ? { ...w, position } : w
      ),
    }))
  },

  updateWindowSize: (id, size) => {
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === id ? { ...w, size } : w
      ),
    }))
  },

  getActiveWindow: () => {
    const { windows, activeWindowId } = get()
    return windows.find((w) => w.id === activeWindowId)
  },

  getMinimizedWindows: () => {
    return get().windows.filter((w) => w.isMinimized)
  },
}))
