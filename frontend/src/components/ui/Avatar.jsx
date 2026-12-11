import './Avatar.css'

export function Avatar({ initials = 'AC', size = 'md', className = '' }) {
  return (
    <span className={`cl-avatar cl-avatar--${size} ${className}`.trim()}>
      {initials}
    </span>
  )
}
