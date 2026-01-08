import { useState, useRef, useEffect } from 'react'
import { executeCommand } from './commands'
import { useWindowStore } from '../../stores/windowStore'

const Terminal = ({ windowId }) => {
  const [history, setHistory] = useState([
    { type: 'output', content: 'Welcome to Akash\'s Portfolio Terminal' },
    { type: 'output', content: 'Type "help" for available commands.\n' },
  ])
  const [currentInput, setCurrentInput] = useState('')
  const [currentPath, setCurrentPath] = useState('/Desktop')
  const [commandHistory, setCommandHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  
  const inputRef = useRef(null)
  const terminalRef = useRef(null)
  const { openWindow } = useWindowStore()

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight
    }
  }, [history])

  useEffect(() => {
    // Focus input on mount
    inputRef.current?.focus()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!currentInput.trim()) {
      setHistory([...history, { type: 'input', content: currentInput, path: currentPath }])
      return
    }

    const newHistory = [
      ...history,
      { type: 'input', content: currentInput, path: currentPath },
    ]

    // Add to command history
    setCommandHistory([currentInput, ...commandHistory])
    setHistoryIndex(-1)

    // Execute command
    const result = await executeCommand(currentInput, currentPath, {
      setPath: setCurrentPath,
      openWindow,
    })

    if (result.clear) {
      setHistory([])
    } else if (result.output) {
      setHistory([...newHistory, { type: 'output', content: result.output, isHtml: result.isHtml }])
    } else {
      setHistory(newHistory)
    }

    if (result.newPath) {
      setCurrentPath(result.newPath)
    }

    setCurrentInput('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (historyIndex < commandHistory.length - 1) {
        const newIndex = historyIndex + 1
        setHistoryIndex(newIndex)
        setCurrentInput(commandHistory[newIndex])
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1
        setHistoryIndex(newIndex)
        setCurrentInput(commandHistory[newIndex])
      } else if (historyIndex === 0) {
        setHistoryIndex(-1)
        setCurrentInput('')
      }
    }
  }

  const focusInput = () => {
    inputRef.current?.focus()
  }

  const getPromptPath = () => {
    const parts = currentPath.split('/')
    return parts[parts.length - 1] || 'Desktop'
  }

  return (
    <div
      ref={terminalRef}
      className="h-full bg-[#1e1e1e] p-4 overflow-auto font-mono text-sm cursor-text"
      onClick={focusInput}
    >
      {history.map((entry, index) => (
        <div key={index} className="mb-1">
          {entry.type === 'input' ? (
            <div className="flex items-center">
              <span className="text-green-400">akash@portfolio</span>
              <span className="text-gray-400">:</span>
              <span className="text-blue-400">~/{getPromptPath()}</span>
              <span className="text-gray-400">$ </span>
              <span className="text-white">{entry.content}</span>
            </div>
          ) : entry.isHtml ? (
            <div 
              className="text-gray-300 whitespace-pre-wrap terminal-output"
              dangerouslySetInnerHTML={{ __html: entry.content }}
            />
          ) : (
            <div className="text-gray-300 whitespace-pre-wrap terminal-output">
              {entry.content}
            </div>
          )}
        </div>
      ))}

      {/* Current input line */}
      <form onSubmit={handleSubmit} className="flex items-center">
        <span className="text-green-400">akash@portfolio</span>
        <span className="text-gray-400">:</span>
        <span className="text-blue-400">~/{getPromptPath()}</span>
        <span className="text-gray-400">$ </span>
        <input
          ref={inputRef}
          type="text"
          value={currentInput}
          onChange={(e) => setCurrentInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent text-white outline-none caret-green-400"
          autoFocus
          spellCheck={false}
          autoComplete="off"
        />
        <span className="w-2 h-4 bg-green-400 animate-blink ml-0.5" />
      </form>
    </div>
  )
}

export default Terminal
