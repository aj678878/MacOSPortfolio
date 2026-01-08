import { useState } from 'react'
import { emails } from '../../data/emails'

const Email = ({ windowId }) => {
  const [selectedEmail, setSelectedEmail] = useState(emails[0])
  const [emailList, setEmailList] = useState(emails)

  const handleEmailClick = (email) => {
    setSelectedEmail(email)
    // Mark as read
    setEmailList(emailList.map(e => 
      e.id === email.id ? { ...e, read: true } : e
    ))
  }

  const handleStarClick = (e, emailId) => {
    e.stopPropagation()
    setEmailList(emailList.map(email => 
      email.id === emailId ? { ...email, starred: !email.starred } : email
    ))
    if (selectedEmail?.id === emailId) {
      setSelectedEmail({ ...selectedEmail, starred: !selectedEmail.starred })
    }
  }

  return (
    <div className="flex h-full">
      {/* Sidebar */}
      <div className="w-52 bg-macos-surface/30 border-r border-white/5 p-3">
        <div className="space-y-1">
          <button className="w-full flex items-center gap-2 px-3 py-2 bg-macos-accent/20 rounded-lg text-white text-sm">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
            Inbox
            <span className="ml-auto bg-macos-accent px-1.5 py-0.5 rounded text-xs">
              {emailList.filter(e => !e.read).length}
            </span>
          </button>
          <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-gray-400 text-sm hover:bg-white/5">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            Starred
          </button>
          <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-gray-400 text-sm hover:bg-white/5">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
            Sent
          </button>
        </div>
      </div>

      {/* Email List */}
      <div className="w-80 border-r border-white/5 overflow-auto">
        <div className="p-2 border-b border-white/5">
          <h2 className="text-sm font-medium text-white px-2">Inbox</h2>
        </div>
        <div className="divide-y divide-white/5">
          {emailList.map((email) => (
            <div
              key={email.id}
              onClick={() => handleEmailClick(email)}
              className={`
                p-3 cursor-pointer transition-colors
                ${selectedEmail?.id === email.id ? 'bg-macos-accent/20' : 'hover:bg-white/5'}
                ${!email.read ? 'bg-white/5' : ''}
              `}
            >
              <div className="flex items-start gap-2">
                <button
                  onClick={(e) => handleStarClick(e, email.id)}
                  className="mt-0.5 text-gray-400 hover:text-yellow-400"
                >
                  <svg
                    className="w-4 h-4"
                    fill={email.starred ? 'currentColor' : 'none'}
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    style={{ color: email.starred ? '#FEBC2E' : undefined }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                </button>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className={`text-sm ${!email.read ? 'font-semibold text-white' : 'text-gray-300'}`}>
                      {email.from}
                    </span>
                    <span className="text-xs text-gray-500">{email.date}</span>
                  </div>
                  <div className={`text-sm truncate ${!email.read ? 'text-white' : 'text-gray-400'}`}>
                    {email.subject}
                  </div>
                  <div className="text-xs text-gray-500 truncate mt-0.5">
                    {email.preview}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reading Pane */}
      <div className="flex-1 flex flex-col overflow-auto">
        {selectedEmail ? (
          <>
            {/* Email Header */}
            <div className="p-4 border-b border-white/5">
              <h1 className="text-lg font-medium text-white mb-2">
                {selectedEmail.subject}
              </h1>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-macos-accent flex items-center justify-center text-white font-medium">
                  {selectedEmail.from.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="text-sm text-white font-medium">
                    {selectedEmail.from}
                    <span className="text-gray-500 font-normal ml-2">
                      {selectedEmail.role}, {selectedEmail.company}
                    </span>
                  </div>
                  <div className="text-xs text-gray-500">
                    {selectedEmail.fromEmail}
                  </div>
                </div>
                <div className="ml-auto text-sm text-gray-500">
                  {selectedEmail.date}
                </div>
              </div>
            </div>

            {/* Email Body */}
            <div className="flex-1 p-4 overflow-auto">
              <div className="text-gray-300 whitespace-pre-wrap leading-relaxed">
                {selectedEmail.body}
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-500">
            Select an email to read
          </div>
        )}
      </div>
    </div>
  )
}

export default Email
