import Image from 'next/image'
import Button from '@/components/ui/Button'
import styles from './CtaBanner.module.scss'

interface CtaBannerProps {
  heading: string
  buttonText: string
  buttonHref: string
  variant?: 'pink' | 'purple'
}

const textures: Record<string, string> = {
  pink: '/images/cta-texture-pink.png',
  purple: '/images/cta-texture-purple.png',
}

export default function CtaBanner({
  heading,
  buttonText,
  buttonHref,
  variant = 'pink',
}: CtaBannerProps) {
  return (
    <div className={`${styles.banner} ${styles[variant]}`}>
      <Image
        src={textures[variant]}
        alt=""
        fill
        style={{ objectFit: 'cover', opacity: 0.3 }}
        unoptimized
        aria-hidden="true"
      />
      <div className={styles.inner}>
        <h2 className={styles.heading}>{heading}</h2>
        <Button
          variant="outline"
          href={buttonHref}
          className={`${styles.btn} ${styles[`btn_${variant}`]}`}
        >
          {buttonText}
        </Button>
      </div>
    </div>
  )
}
