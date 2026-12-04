/**
 * IMPORTANT: This is a temporary, visual-only recreation of
 * https://gh.io/storybook/?path=/story/others-mkt-swp-contentful-contentfulform-searchableselector--default
 * For Demo purposes only. It demonstrates the popup, but is not a complete combobox.
 * TODO: Consider upstreaming later
 */
import React, {useEffect, useRef, useState} from 'react'
import {clsx} from 'clsx'
import {CheckIcon, SearchIcon, TriangleDownIcon, TriangleUpIcon} from '@primer/octicons-react'

import {Stack} from '../../../..'
import styles from './SearchableSelector.module.css'

export type SearchableSelectorOption = {
  value: string
  label: string
  description?: string
}

type SearchableSelectorProps = Omit<React.ComponentPropsWithoutRef<'button'>, 'value' | 'onChange'> & {
  options: SearchableSelectorOption[]
  value: string
  onChange: (value: string) => void
  searchLabel: string
  dropdownClassName?: string
}

export function SearchableSelector({
  options,
  value,
  onChange,
  searchLabel,
  className,
  dropdownClassName,
  children,
  ...triggerProps
}: SearchableSelectorProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const triggerRef = useRef<HTMLButtonElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const filteredOptions = options.filter(option =>
    `${option.label} ${option.description ?? ''}`.toLowerCase().includes(query.trim().toLowerCase()),
  )

  useEffect(() => {
    if (isOpen) searchRef.current?.focus()
  }, [isOpen])

  const closeAndFocusTrigger = () => {
    setIsOpen(false)
    triggerRef.current?.focus()
  }

  return (
    // tabIndex keeps focus inside the root when the popup's padding is clicked, so onBlur only closes for outside focus.
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions
    <div
      className={styles.root}
      tabIndex={-1}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false)
      }}
      onKeyDown={event => {
        if (event.key === 'Escape') closeAndFocusTrigger()
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={isOpen}
        className={clsx(styles.trigger, className)}
        onClick={() => {
          setQuery('')
          setIsOpen(!isOpen)
        }}
        {...triggerProps}
      >
        <span className={styles.value}>{children}</span>
        <span className={styles.indicator}>
          <TriangleUpIcon size={10} />
          <TriangleDownIcon size={10} />
        </span>
      </button>
      {isOpen && (
        <Stack direction="vertical" gap={4} padding={12} className={clsx(styles.dropdown, dropdownClassName)}>
          <Stack direction="horizontal" alignItems="center" gap={8} padding="none" className={styles.search}>
            <input
              ref={searchRef}
              className={styles.searchInput}
              value={query}
              placeholder={searchLabel}
              aria-label={searchLabel}
              onChange={event => setQuery(event.target.value)}
            />
            <SearchIcon size={16} />
          </Stack>
          <ul className={styles.list}>
            {filteredOptions.map(option => (
              <li key={option.value}>
                <button
                  type="button"
                  className={styles.option}
                  aria-current={option.value === value || undefined}
                  onClick={() => {
                    onChange(option.value)
                    closeAndFocusTrigger()
                  }}
                >
                  <span className={styles.label}>{option.label}</span>
                  {option.description && <span className={styles.description}>{option.description}</span>}
                  <span className={styles.check}>{option.value === value && <CheckIcon size={16} />}</span>
                </button>
              </li>
            ))}
          </ul>
        </Stack>
      )}
    </div>
  )
}
