import { AnimatePresence } from 'framer-motion'
import Window from './Window'
import { useWindowStore } from '../../stores/windowStore'

// App imports
import Finder from '../../apps/Finder/Finder'
import Terminal from '../../apps/Terminal/Terminal'
import Email from '../../apps/Email/Email'
import YouTube from '../../apps/YouTube/YouTube'
import Resume from '../../apps/Resume/Resume'
import Solitaire from '../../apps/Solitaire/Solitaire'
import MarkdownViewer from '../../apps/MarkdownViewer/MarkdownViewer'

const appComponents = {
  finder: Finder,
  terminal: Terminal,
  email: Email,
  youtube: YouTube,
  resume: Resume,
  solitaire: Solitaire,
  markdown: MarkdownViewer,
}

const WindowManager = () => {
  const windows = useWindowStore((state) => state.windows)

  return (
    <div className="fixed inset-0 pt-7 pb-20 pointer-events-none z-10">
      <AnimatePresence>
        {windows.map((window) => {
          const AppComponent = appComponents[window.app]
          if (!AppComponent) return null

          return (
            <Window key={window.id} {...window}>
              <AppComponent windowId={window.id} data={window.data} />
            </Window>
          )
        })}
      </AnimatePresence>
    </div>
  )
}

export default WindowManager
