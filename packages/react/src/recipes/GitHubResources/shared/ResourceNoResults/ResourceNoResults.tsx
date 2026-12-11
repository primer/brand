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

// Change the key on filter reapply to replay the entrance animation.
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
