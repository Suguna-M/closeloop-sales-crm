import './Badge.css'

export function Badge({
  children,
  variant = 'lavender-soft',
  shape = 'pill',
  className = '',
}) {
  const shapeClass =
    shape === 'score'
      ? 'cl-badge--score'
      : shape === 'circle'
        ? 'cl-badge--circle'
        : ''

  return (
    <span
      className={`cl-badge cl-badge--${variant} ${shapeClass} ${className}`.trim()}
    >
      {children}
    </span>
  )
}
