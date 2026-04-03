import styles from './AdvertiserCreative.module.scss'

const cards = [
  'Реализация любых креативных идей',
  'Возможность разработки креатива под ключ',
  'Оптимизация охватов',
  'Масштабирование кампаний в пару кликов',
]

export default function AdvertiserCreative() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <h2 className={styles.heading}>Креатив и поддержка</h2>
          <p className={styles.subtitle}>
            Если у вас только идеи, мы поможем с креативом и поддержим на всех этапах
          </p>
        </div>
        <div className={styles.grid}>
          {cards.map((title, i) => (
            <div key={i} className={styles.card}>
              <p className={styles.cardTitle}>{title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
