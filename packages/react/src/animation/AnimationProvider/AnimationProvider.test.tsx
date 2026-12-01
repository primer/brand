import React from 'react'
import {act, fireEvent, render} from '@testing-library/react'
import '@testing-library/jest-dom'

import {AnimationProvider} from './AnimationProvider'
import {Animate} from '../Animate'
import '../../test-utils/mocks/match-media-mock'

describe('AnimationProvider', () => {
  const originalIntersectionObserver = global.IntersectionObserver
  let observers: {
    callback: IntersectionObserverCallback
    instance: IntersectionObserver & {observe: jest.Mock; disconnect: jest.Mock}
  }[]
  const createEntry = (target: Element, isIntersecting: boolean): IntersectionObserverEntry => ({
    target,
    isIntersecting,
    boundingClientRect: target.getBoundingClientRect(),
    intersectionRect: target.getBoundingClientRect(),
    intersectionRatio: isIntersecting ? 1 : 0,
    rootBounds: null,
    time: 0,
  })

  beforeEach(() => {
    observers = []
    global.IntersectionObserver = jest.fn().mockImplementation(callback => {
      const instance = {
        root: null,
        rootMargin: '0px',
        thresholds: [0.4],
        observe: jest.fn(),
        unobserve: jest.fn(),
        disconnect: jest.fn(),
        takeRecords: jest.fn(() => []),
      }
      observers.push({callback, instance})
      return instance
    })
    jest.spyOn(window, 'requestAnimationFrame').mockImplementation(callback => {
      callback(0)
      return 0
    })
  })

  afterEach(() => {
    jest.restoreAllMocks()
    global.IntersectionObserver = originalIntersectionObserver
  })

  it('observes newly added children with the default visibility trigger', () => {
    const {getByText, rerender} = render(
      <AnimationProvider>
        <Animate key="one" animate="fade-in">
          One
        </Animate>
      </AnimationProvider>,
    )
    const initialObserver = observers[observers.length - 1]

    rerender(
      <AnimationProvider>
        <Animate key="one" animate="fade-in">
          One
        </Animate>
        <Animate key="two" animate="fade-in">
          Two
        </Animate>
      </AnimationProvider>,
    )

    const observer = observers[observers.length - 1]
    const added = getByText('Two')
    expect(initialObserver.instance.disconnect).toHaveBeenCalled()
    expect(observer.instance.observe).toHaveBeenCalledWith(added)
    expect(added).toHaveStyle({transitionDelay: '100ms'})
    act(() => {
      observer.callback([createEntry(added, true)], observer.instance)
    })
    expect(added).toHaveClass('Animation--active')
  })

  it.each(['immediate', 'on-visible', 'click'] as const)(
    'adds the initial delay to the stagger with the %s trigger',
    animationTrigger => {
      const {getByText} = render(
        <AnimationProvider animationTrigger={animationTrigger} initialDelay={400} staggerDelayIncrement={150}>
          <Animate animate="fade-in">One</Animate>
          <Animate animate={{variant: 'fade-in', delay: 250}}>Two</Animate>
        </AnimationProvider>,
      )

      const first = getByText('One')
      const second = getByText('Two')
      expect(first).toHaveStyle({transitionDelay: '400ms'})
      expect(second).toHaveStyle({transitionDelay: '550ms'})

      if (animationTrigger === 'on-visible') {
        const observer = observers[observers.length - 1]
        act(() => observer.callback([createEntry(first, true)], observer.instance))
      } else if (animationTrigger === 'click') {
        fireEvent.click(first)
      }

      expect(first).toHaveClass('Animation--active')
    },
  )

  it('adds the initial delay to individual delays without staggering and updates it on rerender', () => {
    const animations = (initialDelay: number, delay: number) => (
      <AnimationProvider animationTrigger="immediate" autoStaggerChildren={false} initialDelay={initialDelay}>
        <Animate animate="fade-in">One</Animate>
        <Animate animate={{variant: 'fade-in', delay}}>Two</Animate>
        <Animate animate="fade-in" style={{transitionDelay: '75ms'}}>
          Three
        </Animate>
      </AnimationProvider>
    )
    const {getByText, rerender} = render(animations(400, 200))
    const first = getByText('One')
    const second = getByText('Two')
    const third = getByText('Three')

    expect(first).toHaveStyle({transitionDelay: '400ms'})
    expect(second).toHaveStyle({transitionDelay: '600ms'})
    expect(third).toHaveStyle({transitionDelay: '75ms'})

    rerender(animations(250, 300))
    expect(first).toHaveStyle({transitionDelay: '250ms'})
    expect(second).toHaveStyle({transitionDelay: '550ms'})

    rerender(animations(0, 300))
    expect(first.style.transitionDelay).toBe('')
    expect(second).toHaveStyle({transitionDelay: '300ms'})
    expect(third).toHaveStyle({transitionDelay: '75ms'})
  })

  it('does not apply the initial delay when animations are disabled', () => {
    const {getByText} = render(
      <AnimationProvider disableAnimations autoStaggerChildren={false} initialDelay={400}>
        <Animate animate="fade-in">One</Animate>
      </AnimationProvider>,
    )

    expect(getByText('One')).not.toHaveClass('Animation')
    expect(getByText('One').style.transitionDelay).toBe('')
  })

  it('only activates clicked animations owned by the click-triggered provider', () => {
    const {getByText} = render(
      <AnimationProvider animationTrigger="click">
        <Animate animate="fade-in">Outer</Animate>
        <AnimationProvider>
          <Animate animate="fade-in">Inner</Animate>
        </AnimationProvider>
      </AnimationProvider>,
    )

    fireEvent.click(getByText('Inner'))
    expect(getByText('Inner')).not.toHaveClass('Animation--active')
    fireEvent.click(getByText('Outer'))
    expect(getByText('Outer')).toHaveClass('Animation--active')
    fireEvent.click(document)
  })

  it('does not scan animated descendants on document clicks', () => {
    const {container, getByText} = render(
      <AnimationProvider animationTrigger="click">
        <Animate animate="fade-in">One</Animate>
      </AnimationProvider>,
    )
    const provider = container.firstElementChild
    if (!provider) throw new Error('Expected the animation provider')
    const queryAnimatedElements = jest.spyOn(provider, 'querySelectorAll')

    fireEvent.click(document.body)
    fireEvent.click(getByText('One'))

    expect(getByText('One')).toHaveClass('Animation--active')
    expect(queryAnimatedElements).not.toHaveBeenCalled()
  })

  it('does not observe or restagger a nested immediate provider', () => {
    const {getByText} = render(
      <AnimationProvider staggerDelayIncrement={500} initialDelay={400}>
        <Animate animate="fade-in">Outer</Animate>
        <AnimationProvider animationTrigger="immediate" runOnce>
          <Animate animate="slide-in-up">One</Animate>
          <Animate animate="slide-in-up">Two</Animate>
        </AnimationProvider>
      </AnimationProvider>,
    )

    const observer = observers[observers.length - 1]
    const outer = getByText('Outer')
    const first = getByText('One')
    const second = getByText('Two')
    expect(observer.instance.observe).toHaveBeenCalledTimes(1)
    expect(observer.instance.observe).toHaveBeenCalledWith(outer)
    expect(outer).toHaveStyle({transitionDelay: '400ms'})
    expect(first).toHaveClass('Animation--active')
    expect(second).toHaveClass('Animation--active')
    expect(second).toHaveStyle({transitionDelay: '100ms'})
    act(() => {
      observer.callback([createEntry(outer, false)], observer.instance)
    })
    expect(first).toHaveClass('Animation--active')
    expect(second).toHaveClass('Animation--active')
  })
})
