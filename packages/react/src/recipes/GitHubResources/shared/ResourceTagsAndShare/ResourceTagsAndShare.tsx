import React, {useEffect, useState} from 'react'
import {useTranslation} from 'react-i18next'
import {CheckIcon, LinkIcon} from '@primer/octicons-react'

import {IconButton, Stack, Text, Token} from '../../../..'
import styles from './ResourceTagsAndShare.module.css'

export type ResourceTagsAndShareProps = {
  /** Localized topic names. */
  tags: string[]
  /** Absolute URL of the page being shared. */
  url: string
  className?: string
}

/**
 * Topic tags and share actions shown at the end of GitHub Resources articles and detail pages.
 * Copy comes from the `GitHubResourcesEbookDetail` namespace.
 */
export function ResourceTagsAndShare({tags, url, className}: ResourceTagsAndShareProps) {
  const {t} = useTranslation('GitHubResourcesEbookDetail')
  const [copyStatus, setCopyStatus] = useState<'copied' | 'copyError' | null>(null)

  useEffect(() => {
    if (copyStatus !== 'copied') return
    const timeout = window.setTimeout(() => setCopyStatus(null), 2000)
    return () => window.clearTimeout(timeout)
  }, [copyStatus])

  const handleCopyLink = async () => {
    // Clear first so repeat copies change the live region text and are announced again.
    setCopyStatus(null)
    try {
      await navigator.clipboard.writeText(url)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('copyError')
    }
  }

  return (
    <Stack
      direction={{narrow: 'vertical', wide: 'horizontal'}}
      alignItems={{narrow: 'flex-start', wide: 'center'}}
      justifyContent="space-between"
      gap={{narrow: 40, wide: 24}}
      padding="none"
      className={className}
    >
      <Stack direction="horizontal" alignItems="center" flexWrap="wrap" gap={16} padding="none">
        <Text size="200" weight="medium">
          {t('tags')}
        </Text>
        <Stack direction="horizontal" flexWrap="wrap" gap={12} padding="none">
          {tags.map(tag => (
            <Token key={tag} as="a" href="#">
              {tag}
            </Token>
          ))}
        </Stack>
      </Stack>
      <Stack direction="horizontal" alignItems="center" gap={8} padding="none">
        <Text size="200" weight="medium">
          {t('share')}
        </Text>
        <IconButton
          icon={copyStatus === 'copied' ? <CheckIcon className={styles.copiedIcon} /> : LinkIcon}
          aria-label={t('copyLink')}
          variant="invisible"
          size="small"
          onClick={handleCopyLink}
        />
        <IconButton
          as="a"
          icon={
            <svg viewBox="0 0 15.3 15.4" fill="currentColor" aria-hidden="true" focusable="false">
              <path d="M14.5 0H.8a.88.88 0 0 0-.8.9v13.6a.88.88 0 0 0 .8.9h7.3v-6h-2V7.1h2V5.4a2.87 2.87 0 0 1 2.5-3.1h.5a10.87 10.87 0 0 1 1.8.1v2.1h-1.3c-1 0-1.1.5-1.1 1.1v1.5h2.3l-.3 2.3h-2v5.9h3.9a.88.88 0 0 0 .9-.8V.8a.86.86 0 0 0-.8-.8z" />
            </svg>
          }
          href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}
          aria-label={t('shareOn', {network: 'Facebook'})}
          target="_blank"
          rel="noreferrer"
          variant="invisible"
          size="small"
        />
        <IconButton
          as="a"
          icon={
            <svg viewBox="0 0 1200 1227" fill="currentColor" aria-hidden="true" focusable="false">
              <path d="M714.163 519.284 1160.89 0h-105.86L667.137 450.887 357.328 0H0l468.492 681.821L0 1226.37h105.866l409.625-476.152 327.181 476.152H1200L714.137 519.284h.026ZM569.165 687.828l-47.468-67.894-377.686-540.24h162.604l304.797 435.991 47.468 67.894 396.2 566.721H892.476L569.165 687.854v-.026Z" />
            </svg>
          }
          href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}`}
          aria-label={t('shareOn', {network: 'X'})}
          target="_blank"
          rel="noreferrer"
          variant="invisible"
          size="small"
        />
        <IconButton
          as="a"
          icon={
            <svg viewBox="0 0 19 18" fill="currentColor" aria-hidden="true" focusable="false">
              <path d="M3.94 2A2 2 0 1 1 2 0a2 2 0 0 1 1.94 2zM4 5.48H0V18h4zm6.32 0H6.34V18h3.94v-6.57c0-3.66 4.77-4 4.77 0V18H19v-7.93c0-6.17-7.06-5.94-8.72-2.91z" />
            </svg>
          }
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
          aria-label={t('shareOn', {network: 'LinkedIn'})}
          target="_blank"
          rel="noreferrer"
          variant="invisible"
          size="small"
        />
        <span role="status" className="visually-hidden">
          {copyStatus && t(copyStatus)}
        </span>
      </Stack>
    </Stack>
  )
}
