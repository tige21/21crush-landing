'use client'

import { useState } from 'react'
import styles from './Faq.module.scss'

const items = [
  {
    question: 'Как посмотреть статистику по моим рекламным кампаниям?',
    answer: null,
  },
  {
    question: 'Как изменить настройки моей рекламной кампании?',
    answer: 'В личном кабинете перейдите в раздел "Кампании" и выберите нужную. Там вы найдете подробные отчеты и графики.',
  },
  {
    question: 'Какие типы рекламы я могу размещать на платформе?',
    answer: null,
  },
  {
    question: 'Как связаться с техподдержкой, если у меня возникли вопросы?',
    answer: null,
  },
  {
    question: 'Как вывести деньги с платформы?',
    answer: null,
  },
]

export default function Faq() {
  const [open, setOpen] = useState<number | null>(1)

  return (
    <section className={styles.section} id="faq">
      <div className={styles.inner}>
        <h2 className={styles.heading}>Вопросы и ответы</h2>
        <ul className={styles.list}>
          {items.map((item, i) => (
            <li key={i} className={styles.item}>
              <button
                className={styles.trigger}
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span className={styles.question}>{item.question}</span>
                <span className={`${styles.plusIcon} ${open === i ? styles.plusIconOpen : ''}`} aria-hidden="true">
                  <span className={styles.line} />
                  <span className={styles.line} />
                </span>
              </button>
              {open === i && item.answer && (
                <p className={styles.answer}>{item.answer}</p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
