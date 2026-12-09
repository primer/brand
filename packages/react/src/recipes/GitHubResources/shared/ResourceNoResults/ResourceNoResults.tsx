import React from 'react'
import {SearchIcon} from '@primer/octovisuals-react'

import {Animate, AnimationProvider, Button, Heading, Text} from '../../../..'
import styles from './ResourceNoResults.module.css'

export type ResourceNoResultsProps = {
  heading: string
  description: string
  resetLabel: string
  onReset: () => void
}

/**
 * Empty state for filtered Resources results. Fills the results region and slides in as soon as it renders, because it
 * responds to the visitor's own filter change. Give it a `key` that changes whenever the filters are reapplied so the
 * animation replays.
 */
export function ResourceNoResults({heading, description, resetLabel, onReset}: ResourceNoResultsProps) {
  return (
    <div className={styles.noResults}>
      <AnimationProvider animationTrigger="immediate">
        <div className={styles.content}>
          <Animate animate="slide-in-up">
            <SearchIcon aria-hidden="true" size={56} className={styles.icon} />
          </Animate>
          <div className={styles.message}>
            <Animate animate="slide-in-up">
              <Heading as="h2" size="5">
                {heading}
              </Heading>
            </Animate>
            <Animate animate="slide-in-up">
              <Text as="p" size="200" variant="muted">
                {description}
              </Text>
            </Animate>
          </div>
          <Animate animate="slide-in-up">
            <Button variant="secondary" onClick={onReset}>
              {resetLabel}
            </Button>
          </Animate>
        </div>
      </AnimationProvider>
    </div>
  )
}
