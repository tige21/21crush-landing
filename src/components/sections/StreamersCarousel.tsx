'use client'

import { useRef } from 'react'
import Image from 'next/image'
import styles from './StreamersCarousel.module.scss'

const streamers = [
  { name: 'Koreshzy', subscribers: '456 тыс. подписчиков' },
  { name: 'Koreshzy', subscribers: '456 тыс. подписчиков' },
  { name: 'Koreshzy', subscribers: '456 тыс. подписчиков' },
  { name: 'Koreshzy', subscribers: '456 тыс. подписчиков' },
  { name: 'Koreshzy', subscribers: '456 тыс. подписчиков' },
]

export default function StreamersCarousel() {
  const trackRef = useRef<HTMLDivElement>(null)

  const scroll = (dir: 'left' | 'right') => {
    const track = trackRef.current
    if (!track) return
    track.scrollBy({ left: dir === 'right' ? 450 : -450, behavior: 'smooth' })
  }

  return (
    <section className={styles.section} id="streamers">
      <div className={styles.inner}>
        <h2 className={styles.heading}>Стримеры резиденты</h2>
        <div className={styles.carouselOuter}>
          <div className={styles.track} ref={trackRef}>
            {streamers.map((s, i) => (
              <div key={i} className={styles.card}>
                <div className={styles.cardImage}>
                  <Image src="/images/streamer-avatar.png" alt={s.name} fill style={{ objectFit: 'cover', borderRadius: '1.25rem' }} unoptimized />
                </div>
                <div className={styles.cardInfo}>
                  <span className={styles.name}>{s.name}</span>
                  <span className={styles.badge}>{s.subscribers}</span>
                </div>
              </div>
            ))}
          </div>
          <button
            className={`${styles.arrow} ${styles.arrowLeft}`}
            onClick={() => scroll('left')}
            aria-label="Предыдущий"
          >
            <Image src="/icons/arrow-left.svg" alt="" width={40} height={40} unoptimized />
          </button>
          <button
            className={`${styles.arrow} ${styles.arrowRight}`}
            onClick={() => scroll('right')}
            aria-label="Следующий"
          >
            <Image src="/icons/arrow-right.svg" alt="" width={40} height={40} unoptimized />
          </button>
        </div>
      </div>
    </section>
  )
}
