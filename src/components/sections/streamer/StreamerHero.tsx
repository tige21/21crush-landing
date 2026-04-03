import styles from './StreamerHero.module.scss'

export default function StreamerHero() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <h1 className={styles.heading}>
          Монетизируй стримы<br />легко и стабильно
        </h1>
        <p className={styles.subtext}>
          Стабильный доход, автоматическая реклама, никаких сложных интеграций
          и самостоятельного поиска рекламодателей.
        </p>
        <a href="#" className={styles.cta}>
          Подключиться через Twitch
        </a>
      </div>
    </section>
  )
}
