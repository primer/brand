import React from 'react'
import {act, fireEvent, render, within} from '@testing-library/react'
import '@testing-library/jest-dom'

import {useWindowSize} from '../../../../hooks/useWindowSize'
import {ResourceFilters, type ResourceFilterGroup, type ResourceFilterValues} from './ResourceFilters'

jest.mock('../../../../hooks/useWindowSize', () => ({
  ...jest.requireActual<typeof import('../../../../hooks/useWindowSize')>('../../../../hooks/useWindowSize'),
  useWindowSize: jest.fn(),
}))

describe('ResourceFilters', () => {
  const originalScrollIntoView = HTMLElement.prototype.scrollIntoView
  const topicGroup = {
    key: 'topics',
    label: 'Topics',
    options: [
      {value: 'ai', label: 'AI'},
      {value: 'cloud', label: 'Cloud'},
    ],
  }
  const typeGroup = {
    key: 'types',
    label: 'Content type',
    options: [{value: 'ebook', label: 'Ebook'}],
  }
  const labels = {filters: 'Filters', closeFilters: 'Close filters', clearAll: 'Clear all', apply: 'Apply'}

  beforeAll(() => {
    HTMLElement.prototype.scrollIntoView = jest.fn()
  })

  beforeEach(() => {
    jest.mocked(useWindowSize).mockReturnValue({isLarge: false})
  })

  afterEach(() => {
    jest.restoreAllMocks()
  })

  afterAll(() => {
    HTMLElement.prototype.scrollIntoView = originalScrollIntoView
  })

  const renderFilters = (
    initialDraftFilters?: ResourceFilterValues,
    appliedFilters: ResourceFilterValues = {topics: ['ai']},
    groups: ResourceFilterGroup[] = [topicGroup],
  ) => {
    const onApply = jest.fn()
    const props = {groups, appliedFilters, initialDraftFilters, labels, onApply}
    const result = render(<ResourceFilters {...props} />)
    const dialog = result.container.querySelector('dialog')
    if (!dialog) throw new Error('Expected the narrow filters dialog')

    dialog.showModal = () => {
      dialog.open = true
    }
    dialog.close = () => {
      if (!dialog.open) return
      dialog.open = false
      dialog.dispatchEvent(new Event('close'))
    }
    dialog.getAnimations = jest.fn().mockReturnValue([])
    jest.spyOn(dialog, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 100, 390, 300))

    const toggle = result.getByRole('button', {name: 'Filters'})
    fireEvent.click(toggle)

    return {...result, dialog, toggle, onApply, props}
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

  it.each<{name: string; groups: ResourceFilterGroup[]; appliedFilters: ResourceFilterValues}>([
    {name: 'SEO topics', groups: [topicGroup], appliedFilters: {topics: ['ai']}},
    {
      name: 'Ebooks types and topics',
      groups: [typeGroup, topicGroup],
      appliedFilters: {types: ['ebook'], topics: ['ai']},
    },
  ])('preserves $name drafts across unrelated wide-screen renders', ({groups, appliedFilters}) => {
    jest.mocked(useWindowSize).mockReturnValue({isLarge: true})
    const onApply = jest.fn()
    const props = {groups, appliedFilters, labels, onApply}
    const {getByRole, rerender} = render(<ResourceFilters {...props} />)

    fireEvent.click(getByRole('checkbox', {name: 'Cloud'}))
    rerender(<ResourceFilters {...props} appliedFilters={{...appliedFilters, topics: [...appliedFilters.topics]}} />)

    expect(getByRole('checkbox', {name: 'AI'})).toBeChecked()
    expect(getByRole('checkbox', {name: 'Cloud'})).toBeChecked()
    expect(onApply).not.toHaveBeenCalled()

    rerender(<ResourceFilters {...props} appliedFilters={{...appliedFilters, topics: ['cloud']}} />)
    expect(getByRole('checkbox', {name: 'AI'})).not.toBeChecked()
    expect(getByRole('checkbox', {name: 'Cloud'})).toBeChecked()
    if (groups.length > 1) expect(getByRole('checkbox', {name: 'Ebook'})).toBeChecked()
  })

  it('does not discard a wide-screen draft when applied selections are reordered', () => {
    jest.mocked(useWindowSize).mockReturnValue({isLarge: true})
    const props = {
      groups: [topicGroup],
      appliedFilters: {topics: ['ai', 'cloud']},
      labels,
      onApply: jest.fn(),
    }
    const {getByRole, rerender} = render(<ResourceFilters {...props} />)

    fireEvent.click(getByRole('checkbox', {name: 'Cloud'}))
    rerender(<ResourceFilters {...props} appliedFilters={{topics: ['cloud', 'ai']}} />)

    expect(getByRole('checkbox', {name: 'AI'})).toBeChecked()
    expect(getByRole('checkbox', {name: 'Cloud'})).not.toBeChecked()
  })

  it('discards a narrow-screen draft when entering wide mode', async () => {
    const {dialog, getByRole, props, rerender} = renderFilters()
    fireEvent.click(within(dialog).getByRole('checkbox', {name: 'Cloud'}))

    jest.mocked(useWindowSize).mockReturnValue({isLarge: true})
    await act(async () => rerender(<ResourceFilters {...props} />))

    const panel = getByRole('complementary', {name: 'Filters'})
    expect(within(panel).getByRole('checkbox', {name: 'AI'})).toBeChecked()
    expect(within(panel).getByRole('checkbox', {name: 'Cloud'})).not.toBeChecked()
  })

  it('resyncs a narrow-screen draft when the applied selections change outside the form', () => {
    const {dialog, props, rerender} = renderFilters()
    expect(within(dialog).getByRole('checkbox', {name: 'AI'})).toBeChecked()

    rerender(<ResourceFilters {...props} appliedFilters={{topics: []}} />)

    expect(within(dialog).getByRole('checkbox', {name: 'AI'})).not.toBeChecked()
  })

  it.each([
    ['fits', 800, true],
    ['does not fit', 500, false],
  ])('only sticks the wide-screen form when it %s the viewport', async (_name, viewportHeight, isSticky) => {
    jest.mocked(useWindowSize).mockReturnValue({isLarge: true})
    jest.spyOn(document.documentElement, 'clientHeight', 'get').mockReturnValue(viewportHeight)
    jest.spyOn(HTMLFormElement.prototype, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 300, 600))

    const {container} = render(
      <ResourceFilters groups={[topicGroup]} appliedFilters={{topics: ['ai']}} labels={labels} onApply={jest.fn()} />,
    )

    await act(async () => {})
    const form = container.querySelector('form')
    expect(form?.classList.contains('stickyFilterForm')).toBe(isSticky)
  })

  it.each<ResourceFilterValues>([{}, {types: ['ebook']}])(
    'normalizes missing groups when resetting to applied filters %j',
    async appliedFilters => {
      const {dialog, toggle, getByRole, props, rerender, onApply} = renderFilters(undefined, appliedFilters, [
        typeGroup,
        topicGroup,
      ])
      fireEvent.click(within(dialog).getByRole('checkbox', {name: 'Cloud'}))
      fireEvent.click(within(dialog).getByRole('button', {name: 'Close filters'}))
      fireEvent.click(toggle)

      expect(within(dialog).getByRole('checkbox', {name: 'Cloud'})).not.toBeChecked()
      expect(within(dialog).getByRole('checkbox', {name: 'Ebook'})).toHaveProperty('checked', 'types' in appliedFilters)
      fireEvent.click(within(dialog).getByRole('checkbox', {name: 'AI'}))
      jest.mocked(useWindowSize).mockReturnValue({isLarge: true})
      await act(async () => rerender(<ResourceFilters {...props} />))

      const panel = getByRole('complementary', {name: 'Filters'})
      expect(within(panel).getByRole('checkbox', {name: 'AI'})).not.toBeChecked()
      fireEvent.click(within(panel).getByRole('button', {name: 'Apply'}))
      expect(onApply).toHaveBeenCalledWith({types: [], topics: [], ...appliedFilters})

      rerender(<ResourceFilters {...props} appliedFilters={{topics: ['cloud']}} />)
      expect(within(panel).getByRole('checkbox', {name: 'Ebook'})).not.toBeChecked()
      expect(within(panel).getByRole('checkbox', {name: 'Cloud'})).toBeChecked()
    },
  )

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

  it.each([
    {action: 'Apply', reason: 'animation ends', expectedFilters: {types: ['ebook'], topics: ['ai', 'cloud']}},
    {action: 'Apply', reason: 'viewport widens', expectedFilters: {types: ['ebook'], topics: ['ai', 'cloud']}},
    {action: 'Clear all', reason: 'animation ends', expectedFilters: {types: [], topics: []}},
  ])(
    '$action updates results once the modal stops blocking them ($reason)',
    async ({action, reason, expectedFilters}) => {
      const {dialog, toggle, onApply, props, rerender} = renderFilters(undefined, {types: ['ebook'], topics: ['ai']}, [
        typeGroup,
        topicGroup,
      ])
      let finishAnimation: () => void = () => {}
      const finished = new Promise<void>(resolve => {
        finishAnimation = resolve
      })
      dialog.getAnimations = jest.fn().mockReturnValue([{finished}])

      fireEvent.click(within(dialog).getByRole('checkbox', {name: 'Cloud'}))
      fireEvent.click(within(dialog).getByRole('button', {name: action}))
      expect(dialog).toHaveAttribute('open')
      expect(onApply).not.toHaveBeenCalled()

      if (reason === 'viewport widens') {
        jest.mocked(useWindowSize).mockReturnValue({isLarge: true})
        rerender(<ResourceFilters {...props} />)
      }
      await act(async () => finishAnimation())

      expect(dialog).not.toHaveAttribute('open')
      expect(onApply).toHaveBeenCalledTimes(1)
      expect(onApply).toHaveBeenCalledWith(expectedFilters)
      if (reason === 'animation ends') expect(toggle).toHaveFocus()
    },
  )

  it('discards a native-cancelled draft after the closing animation', async () => {
    const {dialog, toggle, onApply} = renderFilters()
    const ai = within(dialog).getByRole('checkbox', {name: 'AI'})
    const cloud = within(dialog).getByRole('checkbox', {name: 'Cloud'})
    fireEvent.click(ai)
    fireEvent.click(cloud)

    let finishAnimation: () => void = () => {}
    const finished = new Promise<void>(resolve => {
      finishAnimation = resolve
    })
    dialog.getAnimations = jest.fn().mockReturnValue([{finished}])
    const cancel = new Event('cancel', {cancelable: true})
    fireEvent(dialog, cancel)

    expect(cancel.defaultPrevented).toBe(true)
    expect(dialog).toHaveAttribute('open')
    expect(onApply).not.toHaveBeenCalled()

    await act(async () => finishAnimation())
    expect(dialog).not.toHaveAttribute('open')
    expect(toggle).toHaveFocus()

    fireEvent.click(toggle)
    expect(ai).toBeChecked()
    expect(cloud).not.toBeChecked()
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
