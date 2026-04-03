'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import styles from './StreamerSteps.module.scss'

const PATH = 'M378.5 1084C378.5 1041.2 413.198 1006.5 456 1006.5H730.5C767.227 1006.5 797 976.727 797 940V737.321C797 700.595 767.227 670.821 730.5 670.821H483.5C440.698 670.821 406 636.123 406 593.321V361.501C406 324.774 376.227 295.001 339.5 295.001H87C44.1979 295.001 9.5 260.303 9.5 217.501V0H20.5V217.501C20.5 254.228 50.2731 284.001 87 284.001H339.5C382.302 284.001 417 318.699 417 361.501V593.321C417 630.048 446.773 659.821 483.5 659.821H730.5C773.302 659.821 808 694.519 808 737.321V940C808 982.802 773.302 1017.5 730.5 1017.5H456C419.273 1017.5 389.5 1047.27 389.5 1084V1272H378.5V1084Z'

const steps = [
  {
    icon: '/images/twitch-sign.svg',
    label: 'Зарегистрируйся через Twitch',
    isPrimary: true,
    iconW: 26,
    iconH: 30,
  },
  {
    icon: '/icons/step-search.svg',
    label: 'Выбери рекламодателя и формат размещения',
    isPrimary: false,
    iconW: 24,
    iconH: 24,
  },
  {
    icon: '/icons/step-message.svg',
    label: 'Всегда будь на связи с менеджером',
    isPrimary: false,
    iconW: 24,
    iconH: 24,
  },
  {
    icon: '/icons/step-image.svg',
    label: 'Баннеры и креативы откручиваются автоматически',
    isPrimary: false,
    iconW: 24,
    iconH: 24,
  },
  {
    icon: '/icons/step-wallet.svg',
    label: 'Следи за балансом рекламных кампаний',
    isPrimary: false,
    iconW: 24,
    iconH: 24,
  },
  {
    icon: '/icons/step-chart.svg',
    label: 'Анализируй результаты РК и статистику канала',
    isPrimary: false,
    iconW: 24,
    iconH: 24,
  },
]

const positions = [
  { left: '0%', top: '0%' },
  { left: '21.8%', top: '23.3%' },
  { left: '26%', top: '37.5%' },
  { left: '47.6%', top: '56.2%' },
  { left: '52%', top: '68.1%' },
  { left: '18.5%', top: '91.4%' },
]

export default function StreamerSteps() {
  const sectionRef = useRef<HTMLElement>(null)
  const stepRefs = useRef<(HTMLDivElement | null)[]>([])
  const clipRectRef = useRef<SVGRectElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const update = () => {
      const rect = section.getBoundingClientRect()
      const vh = window.innerHeight
      const scrolled = vh * 0.3 - rect.top
      const total = rect.height * 0.6
      const globalProgress = Math.max(0, Math.min(1, scrolled / total))

      if (clipRectRef.current) {
        clipRectRef.current.setAttribute('height', String(globalProgress * 1272))
      }

      stepRefs.current.forEach((el, i) => {
        if (!el) return
        const start = i / steps.length
        const end = (i + 1) / steps.length
        const stepProgress = Math.max(0, Math.min(1, (globalProgress - start) / (end - start)))
        el.style.setProperty('--fill', String(stepProgress))
        el.classList.toggle(styles.stepFilled, stepProgress >= 0.5)
      })
    }

    window.addEventListener('scroll', update, { passive: true })
    update()
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <section ref={sectionRef} className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.connector} aria-hidden="true">
          <svg
            viewBox="0 0 817 1272"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={styles.connectorSvg}
          >
            <defs>
              <clipPath id="lineReveal">
                <rect ref={clipRectRef} x="0" y="0" width="817" height="0" />
              </clipPath>
            </defs>
            <path d={PATH} fill="#E9E5E8" />
            <path d={PATH} fill="#9d9afc" clipPath="url(#lineReveal)" />
          </svg>
        </div>
        <div className={styles.stepsContainer}>
          {steps.map((step, i) => (
            <div
              key={i}
              ref={(el) => { stepRefs.current[i] = el }}
              className={`${styles.step} ${step.isPrimary ? styles.stepPrimary : ''}`}
              style={{ left: positions[i].left, top: positions[i].top } as React.CSSProperties}
            >
              <div className={`${styles.iconWrap} ${step.isPrimary ? styles.iconWrapPrimary : ''}`}>
                <Image
                  src={step.icon}
                  alt=""
                  width={step.iconW}
                  height={step.iconH}
                  unoptimized
                />
              </div>
              <span className={styles.stepLabel}>{step.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
