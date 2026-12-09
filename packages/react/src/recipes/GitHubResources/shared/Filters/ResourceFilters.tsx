import React, {useEffect, useId, useMemo, useRef, useState} from 'react'
import {FilterIcon, TriangleDownIcon, TriangleUpIcon} from '@primer/octicons-react'
import {clsx} from 'clsx'

import {Button, Checkbox, CheckboxGroup, FormControl, Heading, Stack, Text, useWindowSize} from '../../../..'
import {useStickySidebar} from '../useStickySidebar'
import styles from './ResourceFilters.module.css'

export type ResourceFilterValues = Record<string, string[]>

export type ResourceFilterGroup = {
  key: string
  label: string
  options: {value: string; label: string}[]
}

export type ResourceFiltersProps = {
  groups: ResourceFilterGroup[]
  appliedFilters: ResourceFilterValues
  initialDraftFilters?: ResourceFilterValues
  initiallyOpen?: boolean
  labels: {
    filters: string
    closeFilters: string
    clearAll: string
    apply: string
  }
  onApply: (filters: ResourceFilterValues) => void
}

/**
 *
 * Custom filter menu that's only used on Resource pages
 * TODO: Currently the use-case is niche. Check back on adoption as we may convert this
 *       to a first-class component eventually
 *
 */
export function ResourceFilters({
  groups,
  appliedFilters,
  initialDraftFilters,
  initiallyOpen = false,
  labels,
  onApply,
}: ResourceFiltersProps) {
  const [isFiltersOpen, setIsFiltersOpen] = useState(initiallyOpen)
  const emptyFilters = useMemo(
    () =>
      groups.reduce<ResourceFilterValues>((filters, group) => {
        filters[group.key] = []
        return filters
      }, {}),
    [groups],
  )
  const [draftFilters, setDraftFilters] = useState<ResourceFilterValues>(() => ({
    ...emptyFilters,
    ...appliedFilters,
    ...initialDraftFilters,
  }))
  const [pendingFilters, setPendingFilters] = useState<ResourceFilterValues | null>(null)
  const filtersHeadingId = useId()
  const filtersDialogRef = useRef<HTMLDialogElement>(null)
  const filtersBarRef = useRef<HTMLDivElement>(null)
  const filtersToggleRef = useRef<HTMLButtonElement>(null)
  const pointerDownOnBackdropRef = useRef(false)
  const closingRef = useRef<symbol | null>(null)
  const previousAppliedFiltersRef = useRef(appliedFilters)
  const wasWideRef = useRef(false)
  const {isLarge: isWide = false} = useWindowSize()
  const {ref: filterFormRef, fitsViewport: filterFormFitsViewport} = useStickySidebar<HTMLFormElement>(isWide)

  useEffect(() => {
    const previousAppliedFilters = previousAppliedFiltersRef.current
    const appliedFiltersChanged =
      Object.keys(appliedFilters).length !== Object.keys(previousAppliedFilters).length ||
      Object.entries(appliedFilters).some(([key, values]) => {
        const previousValues = previousAppliedFilters[key]
        return (
          !Object.prototype.hasOwnProperty.call(previousAppliedFilters, key) ||
          values.length !== previousValues.length ||
          values.some(value => !previousValues.includes(value))
        )
      })

    // Applied filters can also change outside the form (e.g. a "no results" reset), so keep the draft in sync.
    if (appliedFiltersChanged || (isWide && !wasWideRef.current)) {
      setDraftFilters({...emptyFilters, ...appliedFilters})
    }
    if (isWide && (!wasWideRef.current || appliedFiltersChanged)) {
      setIsFiltersOpen(false)
    }
    previousAppliedFiltersRef.current = appliedFilters
    wasWideRef.current = isWide
  }, [isWide, appliedFilters, emptyFilters])

  useEffect(() => {
    if (!isFiltersOpen || isWide) return
    const dialog = filtersDialogRef.current
    const filterBar = filtersBarRef.current
    if (!dialog || !filterBar) return

    filterBar.scrollIntoView({block: 'start', behavior: 'instant'})
    const top = Math.max(0, filterBar.getBoundingClientRect().top)
    dialog.style.setProperty('--filters-offset', `${top}px`)
    dialog.showModal()
    const previousOverflow = document.body.style.overflow
    const previousPadding = document.body.style.paddingInlineEnd
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
    const padding = Number.parseFloat(window.getComputedStyle(document.body).paddingInlineEnd)
    document.body.style.paddingInlineEnd = `${padding + scrollbarWidth}px`
    document.body.style.overflow = 'hidden'

    return () => {
      closingRef.current = null
      dialog.classList.remove(styles.filterDialogClosing)
      dialog.close()
      document.body.style.overflow = previousOverflow
      document.body.style.paddingInlineEnd = previousPadding
    }
  }, [isFiltersOpen, isWide])

  useEffect(() => {
    // The results live region is inert while the modal is open.
    if (pendingFilters && (!isFiltersOpen || isWide)) {
      setPendingFilters(null)
      onApply(pendingFilters)
    }
  }, [isFiltersOpen, isWide, onApply, pendingFilters])

  const handleFilterChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (closingRef.current) return
    const {name: group, value, checked} = event.target
    setDraftFilters(previous => ({
      ...previous,
      [group]: checked ? [...previous[group], value] : previous[group].filter(item => item !== value),
    }))
  }

  const closeFilters = () => {
    const dialog = filtersDialogRef.current
    if (!dialog?.open || closingRef.current) return

    const closingId = Symbol()
    closingRef.current = closingId
    dialog.classList.add(styles.filterDialogClosing)

    const finishClosing = () => {
      if (closingRef.current !== closingId) return
      closingRef.current = null
      if (dialog.open) dialog.close()
    }

    // Keep the dialog in the top layer until the fade finishes, including in browsers without overlay transitions.
    const animations = dialog.getAnimations()
    if (animations.length === 0) {
      finishClosing()
    } else {
      const finishAfterAnimations = async () => {
        await Promise.allSettled(animations.map(animation => animation.finished))
        finishClosing()
      }
      void finishAfterAnimations()
    }
  }

  const handleApply = (event: React.FormEvent) => {
    event.preventDefault()
    if (closingRef.current) return
    if (filtersDialogRef.current?.open) {
      setPendingFilters(draftFilters)
      closeFilters()
    } else {
      onApply(draftFilters)
    }
  }

  const handleCloseFilters = () => {
    if (closingRef.current) return
    setDraftFilters({...emptyFilters, ...appliedFilters})
    closeFilters()
  }

  const isBackdropEvent = (event: React.MouseEvent<HTMLDialogElement>) => {
    if (event.target !== event.currentTarget) return false
    const {left, right, top, bottom} = event.currentTarget.getBoundingClientRect()
    return event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom
  }

  const handleOpenFilters = () => setIsFiltersOpen(true)

  const handleDialogPointerDown = (event: React.PointerEvent<HTMLDialogElement>) => {
    pointerDownOnBackdropRef.current = isBackdropEvent(event)
  }

  const handleDialogClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    if (pointerDownOnBackdropRef.current && isBackdropEvent(event)) {
      handleCloseFilters()
    }
    pointerDownOnBackdropRef.current = false
  }

  const handleDialogKeyDown = (event: React.KeyboardEvent<HTMLDialogElement>) => {
    if (event.key !== 'Escape') return
    event.preventDefault()
    event.stopPropagation()
    handleCloseFilters()
  }

  const handleDialogCancel = (event: React.SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault()
    handleCloseFilters()
  }

  const handleDialogClose = (event: React.SyntheticEvent<HTMLDialogElement>) => {
    if (event.currentTarget.open) return
    setIsFiltersOpen(false)
    filtersToggleRef.current?.focus({preventScroll: true})
  }

  const handleClearAll = () => {
    if (closingRef.current) return
    setDraftFilters(emptyFilters)
    if (isWide) {
      onApply(emptyFilters)
    }
  }

  const filterForm = (
    <form
      ref={filterFormRef}
      className={clsx(styles.filterForm, filterFormFitsViewport && styles.stickyFilterForm)}
      onSubmit={handleApply}
    >
      <Stack gap={32} padding="none">
        {groups.map(group => (
          <CheckboxGroup key={group.key} className={styles.filterGroup}>
            <CheckboxGroup.Label className={styles.filterLegend}>
              <Text as="span" size="100" font="monospace" weight="normal">
                {group.label}
              </Text>
            </CheckboxGroup.Label>
            {group.options.map(option => (
              <FormControl
                key={option.value}
                className={clsx(
                  styles.filterOption,
                  draftFilters[group.key].includes(option.value) && styles.filterOptionSelected,
                )}
              >
                <FormControl.Label className={styles.filterOptionLabel}>{option.label}</FormControl.Label>
                <Checkbox
                  name={group.key}
                  value={option.value}
                  checked={draftFilters[group.key].includes(option.value)}
                  onChange={handleFilterChange}
                />
              </FormControl>
            ))}
          </CheckboxGroup>
        ))}
        <Stack direction="horizontal" justifyContent="space-between" gap={16} padding="none">
          <Button type="button" variant="subtle" size="small" onClick={handleClearAll}>
            {labels.clearAll}
          </Button>
          <Button type="submit" variant="secondary" size="small">
            {labels.apply}
          </Button>
        </Stack>
      </Stack>
    </form>
  )

  return (
    <>
      <Stack
        ref={filtersBarRef}
        direction="horizontal"
        alignItems="center"
        justifyContent="space-between"
        gap="none"
        padding="none"
        className={styles.filterBar}
      >
        <Text as="span" size="100" weight="medium" className={styles.filterBarLabel} aria-hidden="true">
          {labels.filters}
        </Text>
        <Button
          ref={filtersToggleRef}
          variant="subtle"
          size="small"
          className={clsx(styles.filtersToggle, isFiltersOpen && styles.filtersToggleActive)}
          aria-label={labels.filters}
          aria-haspopup="dialog"
          leadingVisual={<FilterIcon size={16} />}
          trailingVisual={isFiltersOpen ? <TriangleUpIcon size={16} /> : <TriangleDownIcon size={16} />}
          onClick={handleOpenFilters}
        />
      </Stack>
      {isWide ? (
        <aside aria-label={labels.filters} className={styles.filterPanel}>
          {filterForm}
        </aside>
      ) : (
        // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- The close button and Escape provide keyboard alternatives.
        <dialog
          ref={filtersDialogRef}
          aria-labelledby={filtersHeadingId}
          className={styles.filterDialog}
          onPointerDown={handleDialogPointerDown}
          onClick={handleDialogClick}
          onKeyDown={handleDialogKeyDown}
          onCancel={handleDialogCancel}
          onClose={handleDialogClose}
        >
          <Stack
            direction="horizontal"
            alignItems="center"
            justifyContent="space-between"
            gap="none"
            padding="none"
            className={styles.filterBar}
          >
            <Heading
              as="h2"
              id={filtersHeadingId}
              size="6"
              weight="medium"
              letterSpacing="none"
              className={styles.filterBarLabel}
            >
              {labels.filters}
            </Heading>
            <Button
              variant="subtle"
              size="small"
              className={clsx(styles.filtersToggle, styles.filtersToggleActive)}
              aria-label={labels.closeFilters}
              leadingVisual={<FilterIcon size={16} />}
              trailingVisual={<TriangleUpIcon size={16} />}
              onClick={handleCloseFilters}
            />
          </Stack>
          {filterForm}
        </dialog>
      )}
    </>
  )
}
