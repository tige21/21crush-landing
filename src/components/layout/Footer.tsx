import Image from 'next/image'
import styles from './Footer.module.scss'


const links = [
  { label: 'О нас', href: '#about' },
  { label: 'Наши блогеры', href: '#streamers' },
  { label: 'Нам доверяют', href: '#trust' },
  { label: 'Подключиться', href: '#connect' },
]

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <a href="/" className={styles.logoPill}>
            <Image src="/images/logo-footer.svg" alt="21Crush" width={127} height={24} unoptimized />
          </a>
          <nav className={styles.nav}>
            {links.map((link) => (
              <a key={link.href} href={link.href} className={styles.navLink}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>
        <div className={styles.bottom}>
          <p className={styles.copy}>© 2025 21Crush. Все права защищены.</p>
          <div className={styles.legal}>
            <a href="#" className={styles.legalLink}>Политика конфиденциальности</a>
            <a href="#" className={styles.legalLink}>Условия использования</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
