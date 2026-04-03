import Image from 'next/image'
import styles from './About.module.scss'

export default function About() {
  return (
    <section className={styles.about} id="about">
      <div className={styles.inner}>
        <div className={styles.left}>
          <h2 className={styles.heading}>
            <span className={styles.accent}>21Crush</span>
            {' — способ продвигать и зарабатывать'}
          </h2>
          <p className={styles.subtext}>
            Охват аудитории в тысячах{' '}
            <span className={styles.subtextAccent}>стримов</span>
            {' с единой панели управления'}
          </p>
        </div>
        <div className={styles.right}>
          <div className={styles.imageGrid}>
            <div className={styles.img18}>
              <Image src="/images/image-18.png" alt="Дашборд рекламодателя" fill style={{ objectFit: 'cover', borderRadius: '1rem' }} unoptimized />
            </div>
            <div className={styles.img19}>
              <Image src="/images/image-19.png" alt="Стример" fill style={{ objectFit: 'cover', borderRadius: '1rem' }} unoptimized />
            </div>
            <div className={styles.img20}>
              <Image src="/images/image-20.png" alt="Аналитика" fill style={{ objectFit: 'cover', borderRadius: '1rem' }} unoptimized />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
