import ReactMarkdown from 'react-markdown'

const MarkdownViewer = ({ windowId, data }) => {
  const { content, title } = data || {}

  if (!content) {
    return (
      <div className="h-full flex items-center justify-center text-gray-500">
        No content to display
      </div>
    )
  }

  return (
    <div className="h-full overflow-auto p-6 bg-macos-bg">
      <div className="max-w-2xl mx-auto markdown-content">
        <ReactMarkdown
          components={{
            h1: ({ children }) => (
              <h1 className="text-2xl font-bold mb-4 text-white">{children}</h1>
            ),
            h2: ({ children }) => (
              <h2 className="text-xl font-semibold mb-3 mt-6 text-white">{children}</h2>
            ),
            h3: ({ children }) => (
              <h3 className="text-lg font-medium mb-2 mt-4 text-gray-200">{children}</h3>
            ),
            p: ({ children }) => (
              <p className="mb-3 text-gray-300 leading-relaxed">{children}</p>
            ),
            ul: ({ children }) => (
              <ul className="list-disc list-inside mb-4 space-y-2">{children}</ul>
            ),
            li: ({ children }) => (
              <li className="text-gray-300">{children}</li>
            ),
            strong: ({ children }) => (
              <strong className="text-white font-semibold">{children}</strong>
            ),
            a: ({ href, children }) => (
              <a 
                href={href} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-macos-accent hover:underline"
              >
                {children}
              </a>
            ),
            code: ({ children }) => (
              <code className="bg-macos-surface px-1.5 py-0.5 rounded text-sm font-mono text-gray-300">
                {children}
              </code>
            ),
            hr: () => (
              <hr className="my-6 border-white/10" />
            ),
          }}
        >
          {content}
        </ReactMarkdown>
      </div>
    </div>
  )
}

export default MarkdownViewer
