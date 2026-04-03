'use client'

import { useState } from 'react'
import styles from './AdvertiserFaq.module.scss'

const faqs = [
  {
    q: 'Как посмотреть статистику по моим рекламным кампаниям?',
    a: 'В личном кабинете перейдите в раздел «Кампании» и выберите нужную. Там вы найдёте подробные отчёты и графики.',
  },
  {
    q: 'Как изменить настройки моей рекламной кампании?',
    a: 'В личном кабинете перейдите в раздел «Кампании» и выберите нужную. Там вы найдёте подробные отчёты и графики.',
  },
  {
    q: 'Какие типы рекламы я могу размещать на платформе?',
    a: 'Платформа поддерживает статичные баннеры, мульти-форматные размещения, баннер-оверлеи, видео-ролики и аудио-интеграции.',
  },
  {
    q: 'Как связаться с техподдержкой, если у меня возникли вопросы?',
    a: 'Вы можете обратиться к персональному менеджеру через личный кабинет или написать в чат-бот поддержки.',
  },
  {
    q: 'Как пополнить рекламный бюджет?',
    a: 'Пополнение доступно в разделе «Финансы» личного кабинета. Поддерживаются банковские карты и банковский перевод.',
  },
]

export default function AdvertiserFaq() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <h2 className={styles.heading}>Вопросы и ответы</h2>
        <div className={styles.list}>
          {faqs.map((faq, i) => (
            <div key={i} className={`${styles.item} ${open === i ? styles.itemOpen : ''}`}>
              <button
                className={styles.trigger}
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span className={styles.question}>{faq.q}</span>
                <span className={styles.icon} aria-hidden="true">
                  {open === i ? '−' : '+'}
                </span>
              </button>
              {open === i && (
                <p className={styles.answer}>{faq.a}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
