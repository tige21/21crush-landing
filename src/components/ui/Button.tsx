import styles from './Button.module.scss'

type ButtonVariant = 'primary' | 'outline'
type ButtonSize = 'sm' | 'lg'

interface ButtonProps {
  variant?: ButtonVariant
  size?: ButtonSize
  children: React.ReactNode
  onClick?: () => void
  href?: string
  type?: 'button' | 'submit'
  className?: string
}

export default function Button({
  variant = 'primary',
  size = 'lg',
  children,
  onClick,
  href,
  type = 'button',
  className,
}: ButtonProps) {
  const cls = [
    styles.btn,
    styles[variant],
    size === 'lg' ? styles.sizeLg : styles.sizeSm,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  if (href) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} onClick={onClick} className={cls}>
      {children}
    </button>
  )
}
