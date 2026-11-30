import React from 'react'
import {act, fireEvent, render, within} from '@testing-library/react'
import '@testing-library/jest-dom'

import {ResourceFilters, type ResourceFilterValues} from './ResourceFilters'

jest.mock('../../../../hooks/useWindowSize', () => ({
  ...jest.requireActual<typeof import('../../../../hooks/useWindowSize')>('../../../../hooks/useWindowSize'),
  useWindowSize: () => ({width: 390}),
}))

describe('ResourceFilters', () => {
  const originalScrollIntoView = HTMLElement.prototype.scrollIntoView

  beforeAll(() => {
    HTMLElement.prototype.scrollIntoView = jest.fn()
  })

  afterAll(() => {
    HTMLElement.prototype.scrollIntoView = originalScrollIntoView
  })

  const renderFilters = (initialDraftFilters?: ResourceFilterValues) => {
    const onApply = jest.fn()
    const appliedFilters = {topics: ['ai']}
    const result = render(
      <ResourceFilters
        groups={[
          {
            key: 'topics',
            label: 'Topics',
            options: [
              {value: 'ai', label: 'AI'},
              {value: 'cloud', label: 'Cloud'},
            ],
          },
        ]}
        appliedFilters={appliedFilters}
        initialDraftFilters={initialDraftFilters}
        labels={{filters: 'Filters', closeFilters: 'Close filters', clearAll: 'Clear all', apply: 'Apply'}}
        onApply={onApply}
      />,
    )
    const dialog = result.container.querySelector('dialog')
    if (!dialog) throw new Error('Expected the narrow filters dialog')

    dialog.showModal = () => {
      dialog.open = true
    }
    dialog.close = () => {
      if (!dialog.open) return
      dialog.open = false
      fireEvent(dialog, new Event('close'))
    }
    dialog.getAnimations = jest.fn().mockReturnValue([])
    jest.spyOn(dialog, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 100, 390, 300))

    const toggle = result.getByRole('button', {name: 'Filters'})
    fireEvent.click(toggle)

    return {dialog, toggle, onApply}
  }

  it('starts with the applied selections and applies them unchanged', () => {
    const {dialog, onApply} = renderFilters()

    expect(within(dialog).getByRole('checkbox', {name: 'AI'})).toBeChecked()
    expect(within(dialog).getByRole('checkbox', {name: 'Cloud'})).not.toBeChecked()
    fireEvent.click(within(dialog).getByRole('button', {name: 'Apply'}))

    expect(onApply).toHaveBeenCalledWith({topics: ['ai']})
  })

  it('uses an explicit initial draft instead of the applied selections', () => {
    const {dialog, onApply} = renderFilters({topics: ['cloud']})

    expect(within(dialog).getByRole('checkbox', {name: 'AI'})).not.toBeChecked()
    expect(within(dialog).getByRole('checkbox', {name: 'Cloud'})).toBeChecked()
    fireEvent.click(within(dialog).getByRole('button', {name: 'Apply'}))

    expect(onApply).toHaveBeenCalledWith({topics: ['cloud']})
  })

  it.each([
    ['above', 50],
    ['below', 500],
  ])('dismisses on a backdrop click %s the dialog without applying draft changes', (_position, clientY) => {
    const {dialog, toggle, onApply} = renderFilters()
    const ai = within(dialog).getByRole('checkbox', {name: 'AI'})
    const cloud = within(dialog).getByRole('checkbox', {name: 'Cloud'})
    fireEvent.click(ai)
    fireEvent.click(cloud)

    fireEvent(dialog, new MouseEvent('pointerdown', {bubbles: true, clientX: 200, clientY}))
    fireEvent.click(dialog, {clientX: 200, clientY})

    expect(dialog).not.toHaveAttribute('open')
    expect(onApply).not.toHaveBeenCalled()
    expect(toggle).toHaveFocus()

    fireEvent.click(toggle)
    expect(ai).toBeChecked()
    expect(cloud).not.toBeChecked()
  })

  it('keeps the dialog open when clicking within it', () => {
    const {dialog} = renderFilters()

    fireEvent(dialog, new MouseEvent('pointerdown', {bubbles: true, clientX: 200, clientY: 200}))
    fireEvent.click(dialog, {clientX: 200, clientY: 200})
    fireEvent.click(within(dialog).getByRole('checkbox', {name: 'Cloud'}), {clientX: 200, clientY: 500})

    expect(dialog).toHaveAttribute('open')
    expect(within(dialog).getByRole('checkbox', {name: 'Cloud'})).toBeChecked()
  })

  it('keeps the dialog open when a pointer drag starts inside and ends on the backdrop', () => {
    const {dialog} = renderFilters()

    fireEvent(dialog, new MouseEvent('pointerdown', {bubbles: true, clientX: 200, clientY: 200}))
    fireEvent.click(dialog, {clientX: 200, clientY: 500})

    expect(dialog).toHaveAttribute('open')
  })

  it('keeps the dialog open until its closing animations finish', async () => {
    const {dialog, toggle} = renderFilters()
    let finishAnimation: () => void = () => {}
    const finished = new Promise<void>(resolve => {
      finishAnimation = resolve
    })
    dialog.getAnimations = jest.fn().mockReturnValue([{finished}])

    fireEvent(dialog, new MouseEvent('pointerdown', {bubbles: true, clientX: 200, clientY: 50}))
    fireEvent.click(dialog, {clientX: 200, clientY: 50})

    expect(dialog).toHaveAttribute('open')
    await act(async () => finishAnimation())
    expect(dialog).not.toHaveAttribute('open')
    expect(toggle).toHaveFocus()
  })

  it('closes if a closing animation is cancelled', async () => {
    const {dialog} = renderFilters()
    let cancelAnimation: () => void = () => {}
    const finished = new Promise<void>((_resolve, reject) => {
      cancelAnimation = () => reject(new Error('Animation cancelled'))
    })
    dialog.getAnimations = jest.fn().mockReturnValue([{finished}])

    fireEvent(dialog, new MouseEvent('pointerdown', {bubbles: true, clientX: 200, clientY: 50}))
    fireEvent.click(dialog, {clientX: 200, clientY: 50})

    await act(async () => cancelAnimation())
    expect(dialog).not.toHaveAttribute('open')
  })
})
