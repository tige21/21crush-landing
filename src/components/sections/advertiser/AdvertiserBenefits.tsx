import styles from './AdvertiserBenefits.module.scss'

const items = [
  {
    num: '01.',
    title: 'Массовый охват в одном интерфейсе',
    desc: 'Запускайте рекламу у тысяч стримеров через единую платформу — без переговоров с каждым',
  },
  {
    num: '02.',
    title: 'Понятная модель расчёта за охваты и переходы',
    desc: 'CPV-модель: платите только за реальные просмотры и клики, без скрытых комиссий',
  },
  {
    num: '03.',
    title: 'Любой бюджет, полная прозрачность',
    desc: 'Стартуйте с любой суммы. Детальная аналитика и отчётность в реальном времени',
  },
  {
    num: '04.',
    title: 'Уникальные аудио/визуальные форматы размещения',
    desc: 'Баннеры, оверлеи, видеоролики и аудиоинтеграции — выбирайте форматы под задачу',
  },
  {
    num: '05.',
    title: 'Самостоятельный выбор стримеров или автозапуск',
    desc: 'Фильтруйте по тематике, аудитории и охвату или доверьтесь алгоритму',
  },
]

export default function AdvertiserBenefits() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <h2 className={styles.heading}>Охват до 45 миллионов зрителей в месяц</h2>
        <div className={styles.list}>
          {items.map((item, i) => (
            <div key={i} className={styles.row}>
              <div className={styles.rowLeft}>
                <span className={styles.num}>{item.num}</span>
                <span className={styles.title}>{item.title}</span>
              </div>
              <p className={styles.desc}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
