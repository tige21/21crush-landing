import styles from './AdvertiserFeatures.module.scss'

export default function AdvertiserFeatures() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <h2 className={styles.heading}>21Crush это</h2>

        <div className={styles.feature}>
          <div className={styles.featureText}>
            <h3 className={styles.featureTitle}>Выбор формата размещения</h3>
            <p className={styles.featureDesc}>
              Можно загружать видео или фото, выбирать формат показа в стримах или видео
            </p>
          </div>
          <div className={styles.featureVisual}>
            <div className={styles.platformCard}>
              <div className={styles.platformTabs}>
                <span className={`${styles.tab} ${styles.tabActive}`}>Кампании</span>
                <span className={styles.tab}>Стримы</span>
              </div>
              <div className={styles.platformContent}>
                <div className={styles.campaignRow}>
                  <div className={styles.campaignBar} style={{ width: '72%' }} />
                  <div className={styles.campaignBar} style={{ width: '55%' }} />
                  <div className={styles.campaignBar} style={{ width: '88%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.feature}>
          <div className={styles.featureText}>
            <h3 className={styles.featureTitle}>Отслеживание статистики</h3>
            <p className={styles.featureDesc}>
              Предлагаем внутреннюю систему отслеживания статистики всех рекламных кампаний
            </p>
          </div>
          <div className={styles.featureVisual}>
            <div className={styles.statsGrid}>
              <div className={styles.statCard}>
                <span className={styles.statValue}>8 000</span>
                <span className={styles.statLabel}>Средний онлайн стрима</span>
              </div>
              <div className={styles.statCard}>
                <span className={styles.statValue}>60+</span>
                <span className={styles.statLabel}>Суммарное количество зрителей</span>
              </div>
              <div className={styles.statCard}>
                <span className={styles.statValue}>8 000</span>
                <span className={styles.statLabel}>Количество сообщений в чате</span>
              </div>
              <div className={styles.statCard}>
                <span className={styles.statValue}>60+</span>
                <span className={styles.statLabel}>Количество переходов по ссылке</span>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.feature}>
          <div className={styles.featureText}>
            <h3 className={styles.featureTitle}>Удобный личный кабинет</h3>
            <p className={styles.featureDesc}>
              Минималистичный удобный интерфейс, который хранит в себе множество функций
            </p>
          </div>
          <div className={styles.featureVisual}>
            <div className={styles.dashboardMock}>
              <div className={styles.dashSidebar}>
                <div className={styles.dashSidebarItem} />
                <div className={styles.dashSidebarItem} />
                <div className={styles.dashSidebarItem} />
                <div className={styles.dashSidebarItem} />
              </div>
              <div className={styles.dashMain}>
                <div className={styles.dashHeader} />
                <div className={styles.dashChartArea}>
                  <div className={styles.dashChart} />
                </div>
                <div className={styles.dashCards}>
                  <div className={styles.dashCard} />
                  <div className={styles.dashCard} />
                  <div className={styles.dashCard} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.ctaBanner}>
          <p className={styles.ctaHeading}>Раскройте потенциал вашей аудитории с 21Crush</p>
          <a href="#" className={styles.ctaBtn}>Запустить рекламу</a>
        </div>
      </div>
    </section>
  )
}
