import Image from 'next/image'
import styles from './Advertisers.module.scss'
import CtaBanner from './CtaBanner'

const suitableFor = [
  'массовых медийных кампаний',
  'конверсионных performance-кампаний (с голосовыми интеграциями, ссылками)',
]

const flexibleChoice = [
  'размещение у всех стримеров',
  'размещение у конкретных стримеров',
]

const features = [
  {
    icon: '/icons/ad-icon-1.svg',
    badge: '/icons/ad-badge-1.svg',
    highlight: 'у большого количества стримеров',
    before: 'Размещение сразу ',
    after: ' в одном интерфейсе',
  },
  {
    icon: '/icons/ad-icon-2.svg',
    badge: '/icons/ad-badge-2.svg',
    highlight: 'Низкий CPL / CPV',
    before: '',
    after: ' по сравнению с рынком и запуск кампаний с любым бюджетом',
  },
  {
    icon: '/icons/ad-icon-3.svg',
    badge: '/icons/ad-badge-3.svg',
    highlight: '6 уникальных рекламных форматов',
    before: '',
    after: ', доступных в одной платформе',
  },
  {
    icon: '/icons/ad-icon-4.svg',
    badge: '/icons/ad-badge-4.svg',
    highlight: 'Поддержка любых креативов',
    before: '',
    after: ': видео, аудио, баннеры, изображения',
  },
]

export default function Advertisers() {
  return (
    <section className={styles.section} id="advertiser">
      <div className={styles.inner}>
        <div className={styles.featuresRow}>
          <div className={styles.leftCard}>
            <h2 className={styles.heading}>Для рекламодателей</h2>

            <div className={styles.listGroup}>
              <p className={styles.listLabel}>Подходит как для:</p>
              <ul className={styles.list}>
                {suitableFor.map((item) => (
                  <li key={item} className={styles.listItem}>
                    <Image src="/icons/bullet-pink.svg" alt="" width={28} height={28} className={styles.bullet} unoptimized />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.listGroup}>
              <p className={styles.listLabel}>Гибкий выбор:</p>
              <ul className={styles.list}>
                {flexibleChoice.map((item) => (
                  <li key={item} className={styles.listItem}>
                    <Image src="/icons/bullet-pink.svg" alt="" width={28} height={28} className={styles.bullet} unoptimized />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.megaphoneWrap} aria-hidden="true">
              <Image
                src="/images/megaphone.png"
                alt=""
                width={448}
                height={448}
                className={styles.megaphoneImg}
                unoptimized
              />
            </div>
          </div>

          <div className={styles.rightCol}>
            {features.map((f) => (
              <div key={f.highlight} className={styles.featureCard}>
                <div className={styles.iconWrap}>
                  <Image src={f.icon} alt="" width={48} height={48} unoptimized />
                </div>
                <p className={styles.featureText}>
                  {f.before}
                  <span className={styles.highlight}>{f.highlight}</span>
                  {f.after}
                </p>
                <div className={styles.badge}>
                  <Image src={f.badge} alt="" width={20} height={20} unoptimized />
                </div>
              </div>
            ))}
          </div>
        </div>

        <CtaBanner
          heading="Раскройте потенциал вашей аудитории с 21Crush"
          buttonText="Запустить рекламу"
          buttonHref="#advertiser"
          variant="pink"
        />
      </div>
    </section>
  )
}
