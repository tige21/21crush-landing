import Image from 'next/image'
import styles from './StreamersBenefits.module.scss'
import CtaBanner from './CtaBanner'

const minimalActions = ['подключил оверлей', 'реклама крутится автоматически']

const incomeBoosts = [
  'дополнительных форматов',
  'большего количества баннеров',
  'голосовых интеграций и роликов',
]

const features = [
  {
    icon: '/icons/str-icon-1.svg',
    badge: '/icons/str-badge-1.svg',
    highlight: 'Стабильный поток',
    before: '',
    after: ' рекламных доходов без поиска клиентов',
  },
  {
    icon: '/icons/str-icon-2.svg',
    badge: '/icons/str-badge-2.svg',
    highlight: '',
    before: 'Нет необходимости делать голосовые интеграции (если не куплены брендом)',
    after: '',
  },
  {
    icon: '/icons/str-icon-3.svg',
    badge: '/icons/str-badge-3.svg',
    highlight: 'Прозрачная',
    before: '',
    after: ' система дохода',
  },
  {
    icon: '/icons/str-icon-4.svg',
    badge: '/icons/str-badge-4.svg',
    highlight: 'в личном кабинете',
    before: 'Отображение баланса и доходов ',
    after: '',
  },
]

export default function StreamersBenefits() {
  return (
    <section className={styles.section} id="streamer">
      <div className={styles.inner}>
        <div className={styles.featuresRow}>
          <div className={styles.leftCard}>
            <h2 className={styles.heading}>Для стримеров</h2>

            <div className={styles.listGroup}>
              <p className={styles.listLabel}>Минимум действий:</p>
              <ul className={styles.list}>
                {minimalActions.map((item) => (
                  <li key={item} className={styles.listItem}>
                    <Image src="/icons/bullet-purple.svg" alt="" width={28} height={28} className={styles.bullet} unoptimized />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.listGroup}>
              <p className={styles.listLabel}>Возможность увеличивать доход за счет:</p>
              <ul className={styles.list}>
                {incomeBoosts.map((item) => (
                  <li key={item} className={styles.listItem}>
                    <Image src="/icons/bullet-purple.svg" alt="" width={28} height={28} className={styles.bullet} unoptimized />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.twitchWrap} aria-hidden="true">
              <Image src="/images/twitch-sign-1.png" alt="" width={198} height={229} unoptimized />
            </div>
          </div>

          <div className={styles.rightCol}>
            {features.map((f, i) => (
              <div key={i} className={styles.featureCard}>
                <div className={styles.iconWrap}>
                  <Image src={f.icon} alt="" width={48} height={48} unoptimized />
                </div>
                <p className={styles.featureText}>
                  {f.before}
                  {f.highlight && <span className={styles.highlight}>{f.highlight}</span>}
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
          buttonText="Начать зарабатывать"
          buttonHref="#streamer"
          variant="purple"
        />
      </div>
    </section>
  )
}
