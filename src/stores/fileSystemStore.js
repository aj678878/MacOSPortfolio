import { create } from 'zustand'
import { fileSystem } from '../data/fileSystem'

export const useFileSystemStore = create((set, get) => ({
  root: fileSystem,
  currentPath: '/Desktop',

  navigateTo: (path) => {
    set({ currentPath: path })
  },

  getNodeAtPath: (path) => {
    const { root } = get()
    if (path === '/Desktop' || path === '/') return root

    const parts = path.split('/').filter(Boolean)
    let current = root

    // Skip 'Desktop' if it's the first part
    const startIndex = parts[0] === 'Desktop' ? 1 : 0

    for (let i = startIndex; i < parts.length; i++) {
      if (!current.children) return null
      current = current.children.find((c) => c.name === parts[i])
      if (!current) return null
    }

    return current
  },

  getParentPath: (path) => {
    const parts = path.split('/').filter(Boolean)
    if (parts.length <= 1) return '/Desktop'
    return '/' + parts.slice(0, -1).join('/')
  },

  searchFiles: (query) => {
    const { root } = get()
    const results = []
    const lowerQuery = query.toLowerCase()

    const search = (node, path) => {
      const currentPath = path ? `${path}/${node.name}` : node.name
      
      if (node.name.toLowerCase().includes(lowerQuery)) {
        results.push({ ...node, path: currentPath })
      }

      if (node.children) {
        node.children.forEach((child) => search(child, currentPath))
      }
    }

    if (root.children) {
      root.children.forEach((child) => search(child, '/Desktop'))
    }

    return results
  },

  getFileContent: (path) => {
    const node = get().getNodeAtPath(path)
    return node?.content || null
  },

  getBreadcrumbs: (path) => {
    const parts = path.split('/').filter(Boolean)
    const breadcrumbs = []
    let currentPath = ''

    parts.forEach((part) => {
      currentPath += '/' + part
      breadcrumbs.push({
        name: part,
        path: currentPath,
      })
    })

    return breadcrumbs
  },
}))
