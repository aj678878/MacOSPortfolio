import { fileSystem } from '../../data/fileSystem'

const getNodeAtPath = (path) => {
  if (path === '/Desktop' || path === '/') return fileSystem

  const parts = path.split('/').filter(Boolean)
  let current = fileSystem

  const startIndex = parts[0] === 'Desktop' ? 1 : 0

  for (let i = startIndex; i < parts.length; i++) {
    if (!current.children) return null
    current = current.children.find((c) => c.name === parts[i])
    if (!current) return null
  }

  return current
}

const fortunes = [
  "The best product managers ship, then iterate.",
  "A/B test everything. Including your assumptions.",
  "The roadmap is a living document. Treat it that way.",
  "Talk to users. Then talk to more users.",
  "Data informs decisions. It doesn't make them.",
  "Your biggest competitor is often the status quo.",
  "Ship the MVP. Learn. Repeat.",
  "Every feature request is a hypothesis to be tested.",
  "The best specs are the ones users never have to read.",
  "Build for the user you have, not the user you wish you had.",
]

const cowsay = (message) => {
  const lines = message.match(/.{1,40}/g) || [message]
  const maxLen = Math.max(...lines.map(l => l.length))
  const border = '-'.repeat(maxLen + 2)
  
  let bubble = ` ${border}\n`
  lines.forEach((line, i) => {
    const padding = ' '.repeat(maxLen - line.length)
    if (lines.length === 1) {
      bubble += `< ${line}${padding} >\n`
    } else if (i === 0) {
      bubble += `/ ${line}${padding} \\\n`
    } else if (i === lines.length - 1) {
      bubble += `\\ ${line}${padding} /\n`
    } else {
      bubble += `| ${line}${padding} |\n`
    }
  })
  bubble += ` ${border}`

  return `${bubble}
        \\   ^__^
         \\  (oo)\\_______
            (__)\\       )\\/\\
                ||----w |
                ||     ||`
}

const matrixEffect = () => {
  const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789'
  let result = ''
  for (let i = 0; i < 15; i++) {
    let line = ''
    for (let j = 0; j < 60; j++) {
      const char = chars[Math.floor(Math.random() * chars.length)]
      const brightness = Math.random()
      if (brightness > 0.7) {
        line += `<span style="color: #00ff00">${char}</span>`
      } else if (brightness > 0.4) {
        line += `<span style="color: #008800">${char}</span>`
      } else {
        line += `<span style="color: #004400">${char}</span>`
      }
    }
    result += line + '\n'
  }
  return result
}

const careerPath = `
┌─────────────────────────────────────────────────────────────────┐
│                        CAREER TIMELINE                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  2017 ──── Deloitte Consulting                                  │
│            Business Technology Analyst                          │
│            └─ B2B marketplace & healthtech apps                 │
│                                                                 │
│  2019 ──── Lenskart                                             │
│            Associate Product Manager                            │
│            └─ Store ops at scale (500+ stores)                  │
│                                                                 │
│  2021 ──── Jio Health                                           │
│            Product Manager                                      │
│            └─ COVID vaccination platform                        │
│                                                                 │
│  2022 ──── Powerplay                                            │
│            Lead Product Manager                                 │
│            └─ Construction tech, 30% conversion lift            │
│                                                                 │
│  2024 ──── Planful                                              │
│            Senior Product Manager                               │
│            └─ B2B SaaS, marketing analytics                     │
│                                                                 │
│  2025 ──── Cornell Tech MBA                                     │
│            Class of 2026                                        │
│            └─ New York, NY                                      │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
`

const coffeeArt = `
       ( (
        ) )
      ........
      |      |]
      \\      /
       \`----'

  ☕ Here's your coffee!
  
  Fun fact: This portfolio was built
  with lots of caffeine and curiosity.
`

const helpText = `
Available commands:

  help          Show this help message
  about         Open readme.md
  ls            List directory contents
  ls -a         List all files (including hidden)
  cd <folder>   Change directory
  cat <file>    Display file contents
  clear         Clear terminal screen
  
Easter eggs (try them!):

  whoami        Who is Akash?
  career        View career timeline
  cowsay <msg>  Make a cow say something
  fortune       Get a random PM wisdom
  matrix        Enter the matrix
  coffee        Get some coffee
`

export const executeCommand = async (input, currentPath, actions) => {
  const parts = input.trim().split(/\s+/)
  const cmd = parts[0].toLowerCase()
  const args = parts.slice(1)

  switch (cmd) {
    case 'help':
      return { output: helpText }

    case 'about': {
      const readme = fileSystem.children.find(c => c.name === 'readme.md')
      if (readme) {
        actions.openWindow('markdown', 'readme.md', { data: { content: readme.content, title: 'readme.md' } })
        return { output: 'Opening readme.md...' }
      }
      return { output: 'readme.md not found' }
    }

    case 'clear':
      return { clear: true }

    case 'ls': {
      const showHidden = args.includes('-a')
      const node = getNodeAtPath(currentPath)
      
      if (!node || !node.children) {
        return { output: 'Not a directory' }
      }

      let items = node.children.map(c => {
        const isDir = c.type === 'folder'
        return isDir ? `<span style="color: #64B5F6">${c.name}/</span>` : c.name
      })

      if (showHidden) {
        items = ['<span style="color: #64B5F6">./</span>', '<span style="color: #64B5F6">../</span>', ...items]
      }

      return { output: items.join('  '), isHtml: true }
    }

    case 'cd': {
      if (!args[0] || args[0] === '~') {
        return { newPath: '/Desktop' }
      }

      if (args[0] === '..') {
        const parts = currentPath.split('/').filter(Boolean)
        if (parts.length <= 1) {
          return { newPath: '/Desktop' }
        }
        return { newPath: '/' + parts.slice(0, -1).join('/') }
      }

      if (args[0] === '.') {
        return {}
      }

      // Handle absolute path
      if (args[0].startsWith('/')) {
        const node = getNodeAtPath(args[0])
        if (node && node.type === 'folder') {
          return { newPath: args[0] }
        }
        return { output: `cd: ${args[0]}: No such directory` }
      }

      // Handle relative path
      const newPath = currentPath === '/Desktop' 
        ? `/Desktop/${args[0]}` 
        : `${currentPath}/${args[0]}`
      
      const node = getNodeAtPath(newPath)
      if (node && node.type === 'folder') {
        return { newPath }
      }
      return { output: `cd: ${args[0]}: No such directory` }
    }

    case 'cat': {
      if (!args[0]) {
        return { output: 'Usage: cat <filename>' }
      }

      const filePath = args[0].startsWith('/')
        ? args[0]
        : currentPath === '/Desktop'
          ? `/Desktop/${args[0]}`
          : `${currentPath}/${args[0]}`

      const node = getNodeAtPath(filePath)
      
      if (!node) {
        return { output: `cat: ${args[0]}: No such file` }
      }

      if (node.type === 'folder') {
        return { output: `cat: ${args[0]}: Is a directory` }
      }

      if (node.name.endsWith('.pdf')) {
        return { output: `cat: ${args[0]}: Binary file (use Resume app to view)` }
      }

      return { output: node.content || '(empty file)' }
    }

    case 'whoami':
      return { output: 'Senior Product Manager | Cornell Tech MBA (Class of 2026)\n\n7+ years building products across B2B SaaS, construction tech, healthtech, and omnichannel retail.' }

    case 'career':
      return { output: careerPath }

    case 'cowsay': {
      const message = args.join(' ') || 'Moo! Try: cowsay <your message>'
      return { output: cowsay(message) }
    }

    case 'fortune':
      return { output: `\n💡 ${fortunes[Math.floor(Math.random() * fortunes.length)]}\n` }

    case 'matrix':
      return { output: matrixEffect(), isHtml: true }

    case 'coffee':
      return { output: coffeeArt }

    case 'pwd':
      return { output: currentPath }

    case 'echo':
      return { output: args.join(' ') }

    case 'date':
      return { output: new Date().toString() }

    case 'neofetch':
    case 'screenfetch':
      return { output: `
        ████████████████████████
        ██                    ██
        ██   akash@portfolio  ██
        ██   ──────────────── ██
        ██   OS: macOS Web    ██
        ██   Shell: bash      ██
        ██   Terminal: v1.0   ██
        ██   Role: Sr. PM     ██
        ██   Location: NYC    ██
        ██                    ██
        ████████████████████████
` }

    case 'sudo':
      return { output: 'Nice try! 😏 But this is a portfolio, not a real OS.' }

    case 'rm':
      return { output: 'Whoa there! Let\'s not delete anything. This is a read-only portfolio. 😅' }

    case 'vim':
    case 'nano':
    case 'emacs':
      return { output: `${cmd}: command not found (but I respect your editor choice!)` }

    case 'exit':
      return { output: 'Thanks for exploring! Feel free to close this terminal window.' }

    default:
      if (cmd) {
        return { output: `${cmd}: command not found. Type 'help' for available commands.` }
      }
      return {}
  }
}
