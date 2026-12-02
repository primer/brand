import React from 'react'

import {Link, Stack} from '../../../..'
import styles from './ResourceBackLink.module.css'

export type ResourceBackLinkProps = {
  href: string
  /** Accessible name for the navigation landmark. */
  navigationLabel: string
  children: React.ReactNode
}

/**
 * Back link strip shared by GitHub Resources detail and confirmation pages.
 * It aligns with the Resources SubNav on category index pages.
 */
export function ResourceBackLink({href, navigationLabel, children}: ResourceBackLinkProps) {
  return (
    <nav aria-label={navigationLabel} className={styles.navigation}>
      <Stack direction="horizontal" gap="none" padding="none" className={styles.navigationInner}>
        <Stack direction="horizontal" alignItems="center" gap="none" padding="none" className={styles.backLink}>
          <Link size="small" arrowDirection="start" href={href}>
            {children}
          </Link>
        </Stack>
      </Stack>
    </nav>
  )
}
