import styles from './AdvertiserCta.module.scss'

export default function AdvertiserCta() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <h2 className={styles.heading}>Монетизируйте аудиторию проще, чем когда-либо</h2>
        <div className={styles.buttons}>
          <a href="#" className={styles.btnPrimary}>Оставить заявку</a>
          <a href="#" className={styles.btnOutline}>
            <svg width="23" height="19" viewBox="0 0 23 19" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M19.217 0H3.783C1.694 0 0 1.694 0 3.783v11.434C0 17.306 1.694 19 3.783 19h15.434C21.306 19 23 17.306 23 15.217V3.783C23 1.694 21.306 0 19.217 0ZM15.87 10.217l-6.522 4.348c-.217.145-.471.217-.717.217a1.087 1.087 0 0 1-1.087-1.087V5.305c0-.6.49-1.087 1.087-1.087.246 0 .5.072.717.217l6.522 4.348a1.087 1.087 0 0 1 0 1.434Z" fill="currentColor"/>
            </svg>
            Связаться в Telegram
          </a>
          <a href="#" className={styles.btnOutline}>Запросить консультацию</a>
        </div>
      </div>
    </section>
  )
}
