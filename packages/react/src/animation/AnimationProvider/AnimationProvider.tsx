import React, {createContext, PropsWithChildren, useCallback, useEffect, useMemo, useState} from 'react'

/**
 * Design tokens
 */
import '@primer/brand-primitives/lib/design-tokens/css/tokens/functional/animation/base.css'

/** * Main Stylesheet (as a CSS Module) */
import styles from '../Animation.module.css'
import {useId} from '../../hooks/useId'

export const AnimationVariants = [
  'fade-in',
  'fade-out',
  'slide-in-up',
  'slide-in-down',
  'slide-in-left',
  'slide-in-right',
  'scale-in-up',
  'scale-in-down',
  'scale-in',
  'fill-in-top',
  'scale-in-right',
  'scale-in-left',
  'fill-in-right',
  'reveal-in-up',
] as const

type Variant = (typeof AnimationVariants)[number]

type VariantAdvanced = {
  variant: Variant
  delay?: number
  duration?: number
  ease?: string
}
export type AnimateProps = Variant | VariantAdvanced

type AnimationTrigger = 'click' | 'on-visible' | 'immediate'
type IntersectionVisibilityeOptions = 'bottom-of-screen' | 'middle-of-screen' | 'about-to-leave' | number

type AnimationProviderProps = {
  /**
   * Prevents animations from running inside the provider
   */
  disableAnimations?: boolean
  /**
   * Controls the trigger method for the animation. One of `click`, `on-visible`, or `immediate`.
   */
  animationTrigger?: AnimationTrigger
  /**
   * Controls the intersection observer options for the animation.
   * One of `bottom-of-screen`, `middle-of-screen`, `about-to-leave`, or a number between 0 and 1.
   */
  visibilityOptions?: IntersectionVisibilityeOptions
  /**
   * Will persist the animation end-state after the animation has completed
   */
  runOnce?: boolean

  /**
   * Will stagger the animations of the children using an incrementing delay
   */
  autoStaggerChildren?: boolean

  /**
   * Stagger delay increment. Should be used alongside `autoStaggerChildren`.
   */
  staggerDelayIncrement?: number

  /**
   * Delay before animations begin, in milliseconds.
   */
  initialDelay?: number
}

export const AnimationContext = createContext<AnimationProviderProps>({})

function getIntersectionObserverOptions(animationOptions: AnimationProviderProps): IntersectionObserverInit {
  const {visibilityOptions} = animationOptions

  switch (visibilityOptions) {
    case 'bottom-of-screen':
      return {
        rootMargin: '0px 0px -10% 0px',
        threshold: 0.4,
      }
    case 'middle-of-screen':
      return {
        rootMargin: '0px 0px -30% 0px',
        threshold: 0.4,
      }
    case 'about-to-leave':
      return {
        rootMargin: '0px 0px -100% 0px',
        threshold: 0.4,
      }
    default:
      return typeof visibilityOptions === 'number'
        ? {
            rootMargin: '0px',
            threshold: visibilityOptions / 100,
          }
        : {
            rootMargin: '0px',
            threshold: 0.4,
          }
  }
}

export function AnimationProvider({
  children,
  disableAnimations = false,
  animationTrigger = 'on-visible',
  visibilityOptions = 'bottom-of-screen',
  runOnce = false,
  autoStaggerChildren = true,
  staggerDelayIncrement = 100,
  initialDelay = 0,
}: PropsWithChildren<AnimationProviderProps>) {
  const uniqueId = useId()
  const [animationContext, setAnimationContext] = useState<AnimationProviderProps>({
    disableAnimations,
    animationTrigger,
    visibilityOptions,
    runOnce,
  })
  const manualInitialDelay = autoStaggerChildren ? 0 : initialDelay
  const contextValue = useMemo(
    () => (manualInitialDelay === 0 ? animationContext : {...animationContext, initialDelay: manualInitialDelay}),
    [animationContext, manualInitialDelay],
  )
  const getAnimatedElements = useCallback(() => {
    const provider = document.getElementById(uniqueId)
    if (!provider) return []

    return Array.from(provider.querySelectorAll<HTMLElement>(`.${styles.Animation}`)).filter(
      element => element.closest('[data-animation-provider]') === provider,
    )
  }, [uniqueId])

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion) {
      setAnimationContext({
        disableAnimations: true,
        animationTrigger,
        visibilityOptions,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // add useEffect to add transition-delay to children that contain the Animation class
  useEffect(() => {
    if (!disableAnimations && autoStaggerChildren && uniqueId) {
      const stagger = staggerDelayIncrement
      const items = getAnimatedElements()

      if (items.length === 0) return

      for (let i = 0; i < items.length; i++) {
        items[i].style.transitionDelay = `${initialDelay + i * stagger}ms`
      }
    }
  }, [
    children,
    disableAnimations,
    autoStaggerChildren,
    staggerDelayIncrement,
    initialDelay,
    uniqueId,
    getAnimatedElements,
  ])

  // Immediately run animations and bypass intersection observer
  useEffect(() => {
    if (!disableAnimations && animationTrigger === 'immediate' && uniqueId) {
      const frame = requestAnimationFrame(() => {
        for (const element of getAnimatedElements()) {
          element.classList.add(styles['Animation--active'])
        }
      })

      return () => cancelAnimationFrame(frame)
    }
  }, [children, disableAnimations, animationTrigger, uniqueId, getAnimatedElements])

  useEffect(() => {
    if (!disableAnimations && animationTrigger === 'on-visible') {
      const observer = new IntersectionObserver(
        entries => {
          for (const entry of entries) {
            if (entry.isIntersecting && entry.target.classList.contains(styles.Animation)) {
              entry.target.classList.add(styles['Animation--active'])
            } else {
              if (!runOnce) {
                entry.target.classList.remove(styles['Animation--active'])
              }
            }
          }
        },
        getIntersectionObserverOptions({
          disableAnimations,
          animationTrigger,
          visibilityOptions,
        }),
      )

      for (const element of getAnimatedElements()) {
        observer.observe(element)
      }

      return () => {
        observer.disconnect()
      }
    }

    if (!disableAnimations && animationTrigger === 'click') {
      const handleClick = (event: MouseEvent) => {
        const target = event.target
        if (
          target instanceof Element &&
          target.classList.contains(styles.Animation) &&
          target.closest('[data-animation-provider]')?.id === uniqueId
        ) {
          target.classList.add(styles['Animation--active'])
        }
      }

      document.addEventListener('click', handleClick)

      return () => {
        document.removeEventListener('click', handleClick)
      }
    }
  }, [children, disableAnimations, animationTrigger, visibilityOptions, runOnce, getAnimatedElements, uniqueId])
  return (
    <AnimationContext.Provider value={contextValue}>
      <div id={uniqueId} data-animation-provider>
        {children}
      </div>
    </AnimationContext.Provider>
  )
}
