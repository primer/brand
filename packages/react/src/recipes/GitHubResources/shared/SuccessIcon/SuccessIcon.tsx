import React, {useId} from 'react'
import {CheckCircleIcon} from '@primer/octovisuals-react'

import {Stack, Text} from '../../../..'
import styles from './SuccessIcon.module.css'

/**
 * Animated check-circle Octovisual for the `Hero.Eyebrow` of GitHub Resources confirmation pages.
 */
export function SuccessIcon() {
  const checkMaskId = useId()

  return (
    <Stack direction="horizontal" gap="none" padding="none" className={styles.successIcon}>
      <Text>
        <svg aria-hidden="true" focusable="false" width="0" height="0" className={styles.maskDefinitions}>
          <defs>
            <mask id={checkMaskId} maskUnits="userSpaceOnUse" x="0" y="0" width="96" height="96">
              <path
                className={styles.checkMaskStroke}
                d="M27.95 53.55 L40.15 63.79 L67.79 31.43"
                fill="none"
                stroke="white"
                strokeWidth="16"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
              />
            </mask>
          </defs>
        </svg>
        <CheckCircleIcon
          aria-hidden="true"
          width={64}
          height={64}
          className={styles.successIconGraphic}
          style={{'--success-check-mask': `url(#${checkMaskId})`} as React.CSSProperties}
        />
      </Text>
    </Stack>
  )
}
