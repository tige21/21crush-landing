import Image from 'next/image'
import styles from './StreamerDashboard.module.scss'

const features = [
  {
    title: 'Управление',
    desc: 'Гибкие опции для создания уникального контента',
  },
  {
    title: 'Показатели',
    desc: 'Получайте ценные сведения о своей аудитории',
  },
  {
    title: 'Активация',
    desc: 'Легкая интеграция с вашими любимыми платформами',
  },
]

const formats = [
  {
    icon: '/icons/format-static.svg',
    title: 'Статичный визуал',
    desc: 'Помогаем стримерам монетизировать свой контент на Twitch',
    featured: true,
  },
  {
    icon: '/icons/format-multi.svg',
    title: 'Мульти-форматные размещения',
    desc: 'Помогаем стримерам монетизировать свой контент на Twitch',
    featured: false,
  },
  {
    icon: '/icons/format-banner.svg',
    title: 'Баннер-оверлей',
    desc: 'Помогаем стримерам монетизировать свой контент на Twitch',
    featured: false,
  },
  {
    icon: '/icons/format-video.svg',
    title: 'Видео-ролик',
    desc: 'Помогаем стримерам монетизировать свой контент на Twitch',
    featured: false,
  },
  {
    icon: '/icons/format-audio.svg',
    title: 'Аудио-интеграция',
    desc: 'Помогаем стримерам монетизировать свой контент на Twitch',
    featured: false,
  },
]

export default function StreamerDashboard() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <h2 className={styles.dashHeading}>
          Удобный сервис<br />для управления
        </h2>

        <div className={styles.dashCard}>
          <div className={styles.dashMock} aria-hidden="true">
            <div className={styles.dashSidebar}>
              <div className={styles.dashLogo}>21Crush</div>
              <nav className={styles.dashNav}>
                <span className={styles.dashNavItem}>Редактор</span>
                <span className={styles.dashNavItem}>Реклама по CPV</span>
                <span className={`${styles.dashNavItem} ${styles.dashNavActive}`}>Баннеры</span>
                <span className={styles.dashNavItem}>Предпросмотр</span>
                <span className={styles.dashNavItem}>Чат-бот</span>
                <span className={styles.dashNavItem}>Статистика</span>
                <span className={styles.dashNavItem}>Транзакции</span>
                <span className={styles.dashNavItem}>FAQ</span>
              </nav>
            </div>
            <div className={styles.dashContent}>
              <div className={styles.dashHeader}>
                <div className={styles.dashAvatar} />
                <div className={styles.dashUser}>
                  <span className={styles.dashUsername}>Koreshzy</span>
                  <span className={styles.dashRes}>1280 × 720</span>
                </div>
                <span className={styles.dashDate}>Запрос от 21.02.2026</span>
              </div>
              <div className={styles.dashPreview} />
              <div className={styles.dashUrl}>
                <span className={styles.dashUrlLabel}>OBS ссылка</span>
                <span className={styles.dashUrlActive}>Ссылка активна</span>
              </div>
            </div>
            <div className={styles.dashSettings}>
              <p className={styles.dashSettingsTitle}>Настройка стрима</p>
              {['Баннер1', 'Баннер2', 'Баннер3'].map((b) => (
                <div key={b} className={styles.dashBanner}>
                  <span className={styles.dashBannerName}>{b}</span>
                  <div className={styles.dashBannerModes}>
                    <span className={styles.dashMode}>Авто режим</span>
                    <span className={styles.dashModeInactive}>Ручной режим</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.featuresRow}>
          {features.map((f) => (
            <div key={f.title} className={styles.featureItem}>
              <h3 className={styles.featureTitle}>{f.title}</h3>
              <p className={styles.featureDesc}>{f.desc}</p>
            </div>
          ))}
        </div>

        <div className={styles.formatsSection}>
          <div className={styles.formatsSectionHead}>
            <h2 className={styles.formatsHeading}>Форматы размещений</h2>
            <p className={styles.formatsSubtext}>Чем больше форматов — тем выше доход</p>
          </div>
          <div className={styles.formatsGrid}>
            <div className={styles.formatsRow}>
              {formats.slice(0, 2).map((f) => (
                <div key={f.title} className={`${styles.formatCard} ${f.featured ? styles.formatCardFeatured : ''}`}>
                  <Image src={f.icon} alt="" width={80} height={80} unoptimized />
                  <div className={styles.formatTexts}>
                    <p className={styles.formatTitle}>{f.title}</p>
                    <p className={styles.formatDesc}>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.formatsRow}>
              {formats.slice(2).map((f) => (
                <div key={f.title} className={`${styles.formatCard} ${f.featured ? styles.formatCardFeatured : ''}`}>
                  <Image src={f.icon} alt="" width={80} height={80} unoptimized />
                  <div className={styles.formatTexts}>
                    <p className={styles.formatTitle}>{f.title}</p>
                    <p className={styles.formatDesc}>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
