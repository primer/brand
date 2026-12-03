import {useCallback, useEffect, useRef, useState, type ReactNode, type RefObject} from 'react'
import {useFocusTrap} from '../hooks/useFocusTrap'
import useIsomorphicLayoutEffect from '../hooks/useIsomorphicLayoutEffect'
import {useKeyboardEscape} from '../hooks/useKeyboardEscape'
import {useOnClickOutside} from '../hooks/useOnClickOutside'

// Uses a more traditional burger+takeover menu for narrower viewports.
export function useNarrowMenu(
  isLarge: boolean | undefined,
  toggleRef: RefObject<HTMLButtonElement | null>,
  children: ReactNode,
) {
  const navRef = useRef<HTMLElement>(null)
  const narrowMenuRef = useRef<HTMLDivElement>(null)
  const [isOpen, setIsOpen] = useState(false)
  const [isNarrowLabelHidden, setIsNarrowLabelHidden] = useState(false)
  const isNarrowMenuOpen = !isLarge && isOpen

  useIsomorphicLayoutEffect(() => {
    // This checks if the label should be hidden based on available space.
    const button = toggleRef.current
    const content = button?.parentElement
    const label = button?.querySelector('span')
    if (isLarge || !button || !content || !label) {
      setIsNarrowLabelHidden(false)
      return
    }

    const updateLabelVisibility = () => {
      const icon = button.querySelector('svg')
      if (!icon) return
      const buttonStyles = getComputedStyle(button)
      const contentStyles = getComputedStyle(content)
      const availableWidth =
        content.clientWidth -
        (Number.parseFloat(contentStyles.paddingInlineStart) || 0) -
        (Number.parseFloat(contentStyles.paddingInlineEnd) || 0)
      const requiredWidth =
        label.getBoundingClientRect().width +
        icon.getBoundingClientRect().width +
        (Number.parseFloat(buttonStyles.columnGap) || 0) +
        (Number.parseFloat(buttonStyles.paddingInlineStart) || 0) +
        (Number.parseFloat(buttonStyles.paddingInlineEnd) || 0)

      setIsNarrowLabelHidden(availableWidth > 0 && requiredWidth > availableWidth)
    }

    updateLabelVisibility()
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateLabelVisibility) : undefined
    observer?.observe(content)
    observer?.observe(label)
    if (!observer) {
      // eslint-disable-next-line github/prefer-observers -- Fallback for browsers without ResizeObserver.
      window.addEventListener('resize', updateLabelVisibility)
    }

    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', updateLabelVisibility)
    }
  }, [children, isLarge, toggleRef])

  // Keeps keyboard focus inside the menu while it's open.
  useFocusTrap({containerRef: narrowMenuRef, disabled: !isNarrowMenuOpen})

  // Closing the narrow menu shouldn't affect the wide one.
  const closeNarrowMenu = useCallback(() => {
    if (isLarge) return
    setIsOpen(false)
  }, [isLarge])

  // Only toggles this menu on narrow screens.
  const toggleNarrowMenu = useCallback(() => {
    if (isLarge) return
    setIsOpen(previous => !previous)
  }, [isLarge])

  // Closes the narrow menu when we switch to a wide viewport.
  useEffect(() => {
    if (isLarge) setIsOpen(false)
  }, [isLarge])

  useOnClickOutside(narrowMenuRef, closeNarrowMenu)
  useKeyboardEscape(() => {
    if (isNarrowMenuOpen) {
      closeNarrowMenu()
      toggleRef.current?.focus()
    }
  })

  // Locks page scrolling and gives the open menu the space it needs.
  useEffect(() => {
    if (!isNarrowMenuOpen) return
    const navElement = navRef.current
    const originalOverflow = document.body.style.overflow

    // Keeps the menu within the space below the nav.
    const updateAvailableHeight = () => {
      if (navElement) {
        const navTop = navElement.getBoundingClientRect().top
        navElement.style.setProperty('--subnav-available-height', `${window.innerHeight - navTop}px`)
      }
    }

    document.body.style.overflow = 'hidden'
    updateAvailableHeight()
    // eslint-disable-next-line github/prefer-observers
    window.addEventListener('resize', updateAvailableHeight)

    // Puts page scrolling back and removes the resize listener.
    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('resize', updateAvailableHeight)
      navElement?.style.removeProperty('--subnav-available-height')
    }
  }, [isNarrowMenuOpen])

  return {navRef, narrowMenuRef, isNarrowMenuOpen, closeNarrowMenu, toggleNarrowMenu, isNarrowLabelHidden}
}
