import clsx from 'clsx'
import { Anchor } from 'nextra/components'
import styles from './article-link.module.css'

const NEXTRA_LINK_CLASSES =
  'x:underline x:hover:no-underline x:decoration-from-font x:[text-underline-position:from-font]'

export function ArticleLink({
  children,
  href,
  to,
  title,
  className,
  ...props
}) {
  const targetHref = typeof (href ?? to) === 'string' ? (href ?? to).trim() : (href ?? to)
  const isMissing = !targetHref

  return (
    <Anchor
      href={isMissing ? '/in_development' : targetHref}
      title={title ?? (isMissing ? 'Статья находится в разработке' : undefined)}
      className={clsx(
        NEXTRA_LINK_CLASSES,
        isMissing ? styles.missingLink : styles.normalLink,
        className
      )}
      {...props}
    >
      {children}
    </Anchor>
  )
}
