import Image from 'next/image'
import styles from './ChoosePath.module.scss'

export default function ChoosePath() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.cards}>

          <div className={`${styles.card} ${styles.cardPink}`}>
            <div className={styles.cardBody}>
              <div className={styles.textGroup}>
                <h2 className={styles.title}>Я — рекламодатель</h2>
                <p className={styles.desc}>
                  Узнайте, как мы помогаем продвигать бренд с помощью стримеров
                </p>
              </div>
              <a href="/advertiser" className={`${styles.btn} ${styles.btnPink}`}>
                Подробнее
              </a>
            </div>
            <div className={styles.rocketLg} aria-hidden="true">
              <Image src="/images/rocket-lg.png" alt="" width={186} height={186} unoptimized />
            </div>
            <div className={styles.rocketMd} aria-hidden="true">
              <Image src="/images/rocket-md.png" alt="" width={124} height={124} unoptimized />
            </div>
            <div className={styles.rocketSm} aria-hidden="true">
              <Image src="/images/rocket-sm.png" alt="" width={91} height={91} unoptimized />
            </div>
          </div>

          <div className={`${styles.card} ${styles.cardPurple}`}>
            <div className={styles.cardBody}>
              <div className={styles.textGroup}>
                <h2 className={styles.title}>Я — стример</h2>
                <p className={styles.desc}>
                  Узнайте, как мы помогаем монетизировать ваш канал
                </p>
              </div>
              <a href="/streamer" className={`${styles.btn} ${styles.btnPurple}`}>
                Подробнее
              </a>
            </div>
            <div className={styles.twitch1} aria-hidden="true">
              <Image src="/images/twitch-sign-2.png" alt="" width={129} height={150} unoptimized />
            </div>
            <div className={styles.twitch2} aria-hidden="true">
              <Image src="/images/twitch-sign-3.png" alt="" width={164} height={190} unoptimized />
            </div>
            <div className={styles.twitch3} aria-hidden="true">
              <Image src="/images/twitch-sign-4.png" alt="" width={79} height={92} unoptimized />
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
