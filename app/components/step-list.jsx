import styles from './step-list.module.css'

export function StepList({ children }) {
  return <div className={styles.list}>{children}</div>
}

export function StepItem({ title, children }) {
  return (
    <div className={styles.item}>
      {title && <div className={styles.title}>{title}</div>}
      <div className={styles.body}>{children}</div>
    </div>
  )
}

