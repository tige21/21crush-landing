import styles from './AdvertiserHero.module.scss'

export default function AdvertiserHero() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.content}>
          <h1 className={styles.heading}>
            Продвигайтесь на стримах — масштабно и эффективно
          </h1>
          <p className={styles.subtitle}>
            Помогаем брендам эффективно тратить рекламные бюджеты, размещаясь у блогеров на топ 1 площадке в СНГ среди молодёжи
          </p>
        </div>
        <a href="#" className={styles.cta}>Подключиться через Twitch</a>
      </div>
    </section>
  )
}
