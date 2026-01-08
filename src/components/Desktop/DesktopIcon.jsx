import { memo } from 'react'
import Icons from '../Icons/Icons'

const DesktopIcon = memo(({ icon, isSelected, onClick, onDoubleClick, style }) => {
  return (
    <div
      className={`
        flex flex-col items-center justify-center w-20 cursor-default
        ${isSelected ? 'bg-white/10 rounded-lg' : ''}
      `}
      style={style}
      onClick={onClick}
      onDoubleClick={onDoubleClick}
    >
      <div className="w-14 h-14 flex items-center justify-center mb-1">
        <Icons name={icon.icon} size={56} />
      </div>
      <span
        className={`
          text-xs text-center px-1 py-0.5 rounded max-w-[80px] truncate
          ${isSelected ? 'bg-macos-accent text-white' : 'text-white drop-shadow-md'}
        `}
      >
        {icon.name}
      </span>
    </div>
  )
})

DesktopIcon.displayName = 'DesktopIcon'

export default DesktopIcon
