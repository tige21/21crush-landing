import Image from 'next/image'
import Button from '@/components/ui/Button'
import styles from './Navbar.module.scss'

const logoSrc = 'https://www.figma.com/api/mcp/asset/bf6c9b01-cf4f-48f5-89c9-9505e95d77d1'

const links = [
  { label: 'О нас', href: '#about' },
  { label: 'Наши блогеры', href: '#streamers' },
  { label: 'Нам доверяют', href: '#trust' },
  { label: 'Подключиться', href: '#connect' },
]

export default function Navbar() {
  return (
    <header className={styles.navbar}>
      <div className={styles.inner}>
        <a href="/" className={styles.logo}>
          <Image src={logoSrc} alt="21Crush" width={127} height={24} priority unoptimized />
        </a>
        <nav className={styles.nav}>
          {links.map((link) => (
            <a key={link.href} href={link.href} className={styles.navLink}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className={styles.actions}>
          <Button variant="primary" size="sm" href="#advertiser">
            Я рекламодатель
          </Button>
          <Button variant="outline" size="sm" href="#streamer">
            Я стример
          </Button>
        </div>
      </div>
    </header>
  )
}
