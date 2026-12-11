import './Button.css'

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  type = 'button',
  className = '',
  ...props
}) {
  const classes = [
    'cl-btn',
    `cl-btn--${variant}`,
    `cl-btn--${size}`,
    fullWidth ? 'cl-btn--full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  )
}
