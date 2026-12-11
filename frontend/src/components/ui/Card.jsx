import './Card.css'

export function Card({
  children,
  padding = 'md',
  className = '',
  as: Component = 'div',
  ...props
}) {
  const padClass =
    padding === 'none'
      ? ''
      : padding === 'sm'
        ? 'cl-card--sm'
        : 'cl-card--padded'

  return (
    <Component className={`cl-card ${padClass} ${className}`.trim()} {...props}>
      {children}
    </Component>
  )
}
