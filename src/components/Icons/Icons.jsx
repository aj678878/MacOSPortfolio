import { memo } from 'react'

const Icons = memo(({ name, size = 48, className = '' }) => {
  const iconSize = typeof size === 'number' ? `${size}px` : size

  const icons = {
    finder: (
      <svg viewBox="0 0 64 64" fill="none" style={{ width: iconSize, height: iconSize }} className={className}>
        <rect x="4" y="8" width="56" height="48" rx="4" fill="#1E90FF"/>
        <rect x="4" y="8" width="56" height="12" rx="4" fill="#4169E1"/>
        <circle cx="12" cy="14" r="2" fill="#FF5F57"/>
        <circle cx="20" cy="14" r="2" fill="#FEBC2E"/>
        <circle cx="28" cy="14" r="2" fill="#28C840"/>
        <rect x="10" y="26" width="16" height="24" rx="2" fill="rgba(255,255,255,0.2)"/>
        <rect x="30" y="26" width="24" height="8" rx="1" fill="rgba(255,255,255,0.15)"/>
        <rect x="30" y="38" width="24" height="6" rx="1" fill="rgba(255,255,255,0.1)"/>
        <rect x="30" y="48" width="16" height="6" rx="1" fill="rgba(255,255,255,0.1)"/>
      </svg>
    ),
    terminal: (
      <svg viewBox="0 0 64 64" fill="none" style={{ width: iconSize, height: iconSize }} className={className}>
        <rect x="4" y="8" width="56" height="48" rx="6" fill="#1a1a1a"/>
        <rect x="4" y="8" width="56" height="48" rx="6" stroke="#333" strokeWidth="1"/>
        <rect x="4" y="8" width="56" height="14" rx="6" fill="#2d2d2d"/>
        <circle cx="14" cy="15" r="3" fill="#FF5F57"/>
        <circle cx="24" cy="15" r="3" fill="#FEBC2E"/>
        <circle cx="34" cy="15" r="3" fill="#28C840"/>
        <path d="M14 32L22 38L14 44" stroke="#28C840" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="26" y="42" width="20" height="3" rx="1" fill="#28C840"/>
      </svg>
    ),
    folder: (
      <svg viewBox="0 0 64 64" fill="none" style={{ width: iconSize, height: iconSize }} className={className}>
        <path d="M6 18C6 15.7909 7.79086 14 10 14H24L30 20H54C56.2091 20 58 21.7909 58 24V50C58 52.2091 56.2091 54 54 54H10C7.79086 54 6 52.2091 6 50V18Z" fill="#64B5F6"/>
        <path d="M6 24H58V50C58 52.2091 56.2091 54 54 54H10C7.79086 54 6 52.2091 6 50V24Z" fill="#42A5F5"/>
      </svg>
    ),
    'folder-system': (
      <svg viewBox="0 0 64 64" fill="none" style={{ width: iconSize, height: iconSize }} className={className}>
        <path d="M6 18C6 15.7909 7.79086 14 10 14H24L30 20H54C56.2091 20 58 21.7909 58 24V50C58 52.2091 56.2091 54 54 54H10C7.79086 54 6 52.2091 6 50V18Z" fill="#78909C"/>
        <path d="M6 24H58V50C58 52.2091 56.2091 54 54 54H10C7.79086 54 6 52.2091 6 50V24Z" fill="#607D8B"/>
        <circle cx="32" cy="38" r="8" fill="none" stroke="white" strokeWidth="2"/>
        <path d="M32 32V38L36 42" stroke="white" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    email: (
      <svg viewBox="0 0 64 64" fill="none" style={{ width: iconSize, height: iconSize }} className={className}>
        <rect x="6" y="14" width="52" height="36" rx="4" fill="#4CAF50"/>
        <path d="M6 20L32 36L58 20" stroke="white" strokeWidth="3" strokeLinecap="round"/>
        <path d="M6 18C6 15.7909 7.79086 14 10 14H54C56.2091 14 58 15.7909 58 18L32 36L6 18Z" fill="#66BB6A"/>
      </svg>
    ),
    youtube: (
      <svg viewBox="0 0 64 64" fill="none" style={{ width: iconSize, height: iconSize }} className={className}>
        <rect x="4" y="12" width="56" height="40" rx="8" fill="#FF0000"/>
        <path d="M26 24V40L42 32L26 24Z" fill="white"/>
      </svg>
    ),
    resume: (
      <svg viewBox="0 0 64 64" fill="none" style={{ width: iconSize, height: iconSize }} className={className}>
        <path d="M12 6H40L52 18V58H12V6Z" fill="#E53935"/>
        <path d="M40 6V18H52" fill="#FFCDD2"/>
        <path d="M40 6L52 18H40V6Z" fill="#EF9A9A"/>
        <rect x="18" y="26" width="28" height="3" rx="1" fill="white" opacity="0.9"/>
        <rect x="18" y="33" width="24" height="2" rx="1" fill="white" opacity="0.7"/>
        <rect x="18" y="39" width="20" height="2" rx="1" fill="white" opacity="0.7"/>
        <rect x="18" y="45" width="26" height="2" rx="1" fill="white" opacity="0.7"/>
      </svg>
    ),
    solitaire: (
      <svg viewBox="0 0 64 64" fill="none" style={{ width: iconSize, height: iconSize }} className={className}>
        <rect x="8" y="6" width="32" height="44" rx="4" fill="#1E88E5" transform="rotate(-5 8 6)"/>
        <rect x="16" y="10" width="32" height="44" rx="4" fill="#E53935" transform="rotate(5 16 10)"/>
        <rect x="12" y="8" width="32" height="44" rx="4" fill="white"/>
        <text x="18" y="28" fill="#E53935" fontSize="20" fontWeight="bold">A</text>
        <path d="M30 20L34 28L42 28L36 34L38 42L30 38L22 42L24 34L18 28L26 28L30 20Z" fill="#E53935"/>
      </svg>
    ),
    markdown: (
      <svg viewBox="0 0 64 64" fill="none" style={{ width: iconSize, height: iconSize }} className={className}>
        <path d="M12 6H40L52 18V58H12V6Z" fill="#424242"/>
        <path d="M40 6V18H52" fill="#757575"/>
        <path d="M40 6L52 18H40V6Z" fill="#616161"/>
        <text x="20" y="44" fill="white" fontSize="16" fontWeight="bold">MD</text>
      </svg>
    ),
    pdf: (
      <svg viewBox="0 0 64 64" fill="none" style={{ width: iconSize, height: iconSize }} className={className}>
        <path d="M12 6H40L52 18V58H12V6Z" fill="#E53935"/>
        <path d="M40 6V18H52" fill="#FFCDD2"/>
        <path d="M40 6L52 18H40V6Z" fill="#EF9A9A"/>
        <text x="18" y="44" fill="white" fontSize="12" fontWeight="bold">PDF</text>
      </svg>
    ),
    trash: (
      <svg viewBox="0 0 64 64" fill="none" style={{ width: iconSize, height: iconSize }} className={className}>
        <path d="M16 20H48V54C48 56.2091 46.2091 58 44 58H20C17.7909 58 16 56.2091 16 54V20Z" fill="#78909C"/>
        <rect x="12" y="14" width="40" height="6" rx="2" fill="#90A4AE"/>
        <rect x="26" y="8" width="12" height="6" rx="1" fill="#90A4AE"/>
        <rect x="22" y="26" width="3" height="24" rx="1" fill="#546E7A"/>
        <rect x="30" y="26" width="3" height="24" rx="1" fill="#546E7A"/>
        <rect x="38" y="26" width="3" height="24" rx="1" fill="#546E7A"/>
      </svg>
    ),
    file: (
      <svg viewBox="0 0 64 64" fill="none" style={{ width: iconSize, height: iconSize }} className={className}>
        <path d="M12 6H40L52 18V58H12V6Z" fill="#ECEFF1"/>
        <path d="M40 6V18H52" fill="#CFD8DC"/>
        <path d="M40 6L52 18H40V6Z" fill="#B0BEC5"/>
        <rect x="18" y="26" width="28" height="2" rx="1" fill="#90A4AE"/>
        <rect x="18" y="32" width="24" height="2" rx="1" fill="#90A4AE"/>
        <rect x="18" y="38" width="20" height="2" rx="1" fill="#90A4AE"/>
      </svg>
    ),
  }

  return icons[name] || icons.file
})

Icons.displayName = 'Icons'

export default Icons
