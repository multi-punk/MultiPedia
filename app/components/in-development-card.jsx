'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import styles from './in-development-card.module.css'

export function InDevelopmentCard() {
  const router = useRouter()

  const handleBack = () => {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      router.back()
    } else {
      router.push('/')
    }
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <span className={styles.badge}>В разработке</span>
        <h1 className={styles.title}>В данный момент статьи нет</h1>
        <p className={styles.description}>
          Эта статья ещё не написана и сейчас находится в разработке. Мы активно
          дополняем базу знаний <strong>MultiPedia</strong> — совсем скоро
          материал появится на сайте.
        </p>
        <div className={styles.actions}>
          <button
            type="button"
            onClick={handleBack}
            className={styles.primaryButton}
          >
            ← Вернуться назад
          </button>
          <Link href="/" className={styles.secondaryButton}>
            На главную
          </Link>
        </div>
      </div>
    </div>
  )
}
