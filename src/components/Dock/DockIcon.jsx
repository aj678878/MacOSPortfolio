import { memo } from 'react'
import { motion } from 'framer-motion'
import Icons from '../Icons/Icons'

const DockIcon = memo(({ item, scale, isOpen, isBouncing, onMouseEnter, onClick }) => {
  return (
    <motion.div
      className="relative flex flex-col items-center cursor-pointer"
      onMouseEnter={onMouseEnter}
      onClick={onClick}
      animate={{
        scale,
        y: isBouncing ? [0, -20, 0, -10, 0] : 0,
      }}
      transition={{
        scale: { type: 'spring', stiffness: 400, damping: 25 },
        y: { duration: 0.5, ease: 'easeInOut' },
      }}
      style={{ originY: 1 }}
    >
      {/* Tooltip */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: scale > 1.3 ? 1 : 0, y: scale > 1.3 ? 0 : 10 }}
        className="absolute -top-8 px-2 py-1 bg-gray-800/90 rounded text-xs text-white whitespace-nowrap pointer-events-none"
      >
        {item.name}
      </motion.div>
      
      {/* Icon */}
      <div className="w-12 h-12 flex items-center justify-center">
        <Icons name={item.icon} size={48} />
      </div>
      
      {/* Open indicator dot */}
      {isOpen && (
        <div className="absolute -bottom-1 w-1 h-1 bg-white/80 rounded-full" />
      )}
    </motion.div>
  )
})

DockIcon.displayName = 'DockIcon'

export default DockIcon
