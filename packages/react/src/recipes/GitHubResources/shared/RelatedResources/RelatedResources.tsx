import React, {useId} from 'react'

import {Box, GridlineGroup, Heading} from '../../../..'
import styles from './RelatedResources.module.css'

export type RelatedResourcesProps = {
  heading: string
  /** One `GridlineGroup.Item` per resource. */
  children: React.ReactNode
}

/**
 * "Explore other resources" section with a centered heading and a gridline of cards.
 * The caller decides how many cards fit per row through each item's span.
 */
export function RelatedResources({heading, children}: RelatedResourcesProps) {
  const headingId = useId()

  return (
    <section aria-labelledby={headingId}>
      <Box paddingInlineStart={20} paddingInlineEnd={20} className={styles.intro}>
        <Heading as="h2" size="3" id={headingId}>
          {heading}
        </Heading>
      </Box>
      <Box className={styles.frame}>
        <Box className={styles.container}>
          <GridlineGroup outerBorder="inline" fullWidth>
            {children}
          </GridlineGroup>
        </Box>
      </Box>
    </section>
  )
}
