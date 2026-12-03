import {CSSProperties, useContext, useMemo} from 'react'
import {AnimateProps, AnimationContext, AnimationVariants} from './AnimationProvider'

import styles from './Animation.module.css'

const animationTypeToClass = AnimationVariants.reduce((acc, key) => {
  acc[key] = styles[`Animation--${key}`]
  return acc
}, {})

/**
 * A hook that returns CSS classes and styles for animating an element.
 * @param {AnimateProps} [animateProps] - An object containing animation properties.
 * @returns {{classes: string; styles: CSSProperties}} - An object containing CSS classes and styles for animating an element.
 */
export const useAnimation = (animateProps?: AnimateProps): {classes: string; styles: CSSProperties} => {
  const {disableAnimations, initialDelay = 0} = useContext(AnimationContext)

  const animationClasses = useMemo(() => {
    if (!animateProps || disableAnimations) {
      return ''
    }

    const defaultClasses = styles.Animation
    const dynamicClasses: string[] = []

    const animationType = typeof animateProps === 'string' ? animateProps : animateProps.variant
    const animationClass = animationTypeToClass[animationType]
    if (animationClass) {
      dynamicClasses.push(animationClass)
    }

    return `${defaultClasses} ${dynamicClasses.join(' ')}`
  }, [animateProps, disableAnimations])

  const animationStyles = useMemo(() => {
    if (!animateProps) {
      return {}
    }

    const newStyles: CSSProperties = {}
    const delay = typeof animateProps === 'object' ? animateProps.delay : undefined

    if (typeof delay === 'number' || (!disableAnimations && initialDelay !== 0)) {
      newStyles.transitionDelay = `${(delay ?? 0) + (disableAnimations ? 0 : initialDelay)}ms`
    }

    if (typeof animateProps === 'object') {
      const {duration, ease} = animateProps
      if (typeof duration === 'number') {
        newStyles.transitionDuration = `${duration}ms`
      }

      if (ease) {
        newStyles.transitionTimingFunction = ease
      }
    }

    return newStyles
  }, [animateProps, disableAnimations, initialDelay])

  return {
    classes: animationClasses,
    styles: animationStyles,
  }
}
