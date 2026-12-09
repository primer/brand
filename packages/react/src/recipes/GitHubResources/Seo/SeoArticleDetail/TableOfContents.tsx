import React, {useEffect, useId, useRef, useState} from 'react'
import {TriangleDownIcon, TriangleUpIcon} from '@primer/octicons-react'
import {clsx} from 'clsx'

import {Text} from '../../../..'
import styles from './TableOfContents.module.css'

export type TableOfContentsItem = {
  id: string
  label: string
}

export type TableOfContentsProps = {
  heading: string
  items: TableOfContentsItem[]
  articleRef: React.RefObject<HTMLDivElement | null>
  /** Narrow screens collapse the list behind a toggle in the bar. */
  isOpen: boolean
  /** Narrow screens only show the bar once the reader has scrolled past the article header. */
  isBarVisible: boolean
  onOpenChange: (isOpen: boolean) => void
  className?: string
}

/**
 * Table of contents for long articles. It sits beside the article on wide screens and becomes a sticky
 * bar with a drop-down list on narrow screens.
 */
export function TableOfContents({
  heading,
  items,
  articleRef,
  isOpen,
  isBarVisible,
  onOpenChange,
  className,
}: TableOfContentsProps) {
  const headingId = useId()
  const listId = useId()
  const toggleRef = useRef<HTMLButtonElement>(null)
  const rootRef = useRef<HTMLElement>(null)
  const [activeId, setActiveId] = useState(items[0]?.id)

  useEffect(() => {
    const article = articleRef.current
    if (!article) return
    const headings = Array.from(article.querySelectorAll('h2[id], h3[id]')).filter(sectionHeading =>
      items.some(item => item.id === sectionHeading.id),
    )

    const updateActiveSection = () => {
      const scrollPadding = Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
      let current = items[0]?.id
      for (const sectionHeading of headings) {
        // Use the same reading line as native fragment navigation, allowing for fractional pixels.
        const scrollMargin = Number.parseFloat(getComputedStyle(sectionHeading).scrollMarginTop) || 0
        if (sectionHeading.getBoundingClientRect().top > scrollPadding + scrollMargin + 1) break
        current = sectionHeading.id
      }
      setActiveId(current)
    }

    updateActiveSection()
    const observer = new ResizeObserver(updateActiveSection)
    observer.observe(article)
    // eslint-disable-next-line github/prefer-observers -- A scroll can skip entire headings between frames.
    window.addEventListener('scroll', updateActiveSection)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', updateActiveSection)
    }
  }, [articleRef, items])

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      onOpenChange(false)
      toggleRef.current?.focus()
    }
    const handlePointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) onOpenChange(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [isOpen, onOpenChange])

  return (
    <nav
      ref={rootRef}
      aria-labelledby={headingId}
      className={clsx(styles.toc, isBarVisible && styles.barVisible, isOpen && styles.open, className)}
    >
      <div className={styles.header}>
        <Text as="div" id={headingId} size="100" font="monospace" variant="muted" className={styles.heading}>
          {heading}
        </Text>
        <button
          ref={toggleRef}
          type="button"
          aria-expanded={isOpen}
          aria-controls={listId}
          aria-labelledby={headingId}
          className={styles.toggle}
          onClick={() => onOpenChange(!isOpen)}
        >
          {isOpen ? <TriangleUpIcon size={12} /> : <TriangleDownIcon size={12} />}
        </button>
      </div>
      <ul id={listId} className={styles.list}>
        {items.map(item => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              // Storybook's <base target="_parent"> would send the hash to the manager window.
              target="_self"
              aria-current={item.id === activeId ? 'location' : undefined}
              className={styles.link}
              onClick={() => onOpenChange(false)}
            >
              <span aria-hidden="true" className={styles.marker} />
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
