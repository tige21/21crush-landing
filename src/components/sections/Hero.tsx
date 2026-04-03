import Button from '@/components/ui/Button'
import styles from './Hero.module.scss'

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.blob} aria-hidden="true" />
      <div className={styles.inner}>
        <div className={styles.content}>
          <h1 className={styles.heading}>
            Соединяем бренды с инфлюенсерами
          </h1>
          <p className={styles.subtitle}>
            Помогаем стримерам монетизировать свой контент на Twitch, а брендам
            эффективно тратить рекламные бюджеты, размещаясь у блогеров на
            топ 1 площадке в СНГ среди молодежи
          </p>
          <div className={styles.actions}>
            <Button variant="primary" href="#advertiser">
              Запустить рекламу
            </Button>
            <Button variant="outline" href="#streamer">
              Зарабатывать на стримах
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
