'use client'

import styles from './item-infobox.module.css'

const SPACING_CLASSES = {
  both: styles.spacingBoth,
  top: styles.spacingTop,
  bottom: styles.spacingBottom,
  none: styles.spacingNone,
}

export function ItemInfobox({
  title,
  subtitle,
  image,
  alt,
  type,
  stats = [],
  itemId,
  spacing = 'both',
  children,
}) {
  const spacingClass = SPACING_CLASSES[spacing] ?? styles.spacingBoth

  const card = (
    <aside className={children ? styles.infobox : `${styles.infobox} ${spacingClass}`}>
      <div className={styles.header}>
        <div className={styles.title}>{title}</div>
        {subtitle && <div className={styles.subtitle}>{subtitle}</div>}
      </div>

      {image && (
        <div className={styles.preview}>
          <img
            src={image}
            alt={alt || title}
            className={styles.image}
          />
        </div>
      )}

      {(type || stats.length > 0) && (
        <>
          <div className={styles.sectionBar}>Характеристики</div>
          <div className={styles.stats}>
            {type && (
              <div className={styles.row}>
                <span className={styles.label}>Тип</span>
                <span className={styles.badge}>{type}</span>
              </div>
            )}
            {stats.map((stat, idx) => (
              <div key={idx} className={styles.row}>
                <span className={styles.label}>{stat.label}</span>
                <span className={styles.value}>{stat.value}</span>
              </div>
            ))}
          </div>
        </>
      )}

      {itemId && (
        <div className={styles.footer}>Текстовый ID: {itemId}</div>
      )}
    </aside>
  )

  if (children) {
    return (
      <div className={`${styles.layout} ${spacingClass}`}>
        <div className={styles.content}>{children}</div>
        {card}
      </div>
    )
  }

  return card
}
