import React from 'react'
import {render} from '@testing-library/react'
import '@testing-library/jest-dom'
import {axe, toHaveNoViolations} from 'jest-axe'

import {GridlineGroup} from './GridlineGroup'

expect.extend(toHaveNoViolations)

describe('GridlineGroup', () => {
  it('renders items in a gapless grid without gutters', () => {
    const {getByTestId, getAllByTestId} = render(
      <GridlineGroup>
        <GridlineGroup.Item span={4}>One</GridlineGroup.Item>
        <GridlineGroup.Item span={4}>Two</GridlineGroup.Item>
      </GridlineGroup>,
    )

    const root = getByTestId(GridlineGroup.testIds.grid)

    expect(root).toHaveClass('Grid--columnGap-none', 'Grid--rowGap-none')
    expect(root).not.toHaveClass('Grid--has-gutters')
    expect(getAllByTestId(GridlineGroup.testIds.item)).toHaveLength(2)
  })

  it('passes Grid.Column props through to items', () => {
    const {getByText} = render(
      <GridlineGroup>
        <GridlineGroup.Item span={{xsmall: 12, large: 6}} className="custom">
          Item
        </GridlineGroup.Item>
      </GridlineGroup>,
    )

    expect(getByText('Item')).toHaveClass(
      'GridlineGroup__item',
      'Grid__column--xsmall-span-12',
      'Grid__column--large-span-6',
      'custom',
    )
  })

  it.each(['inline', 'block', 'all'] as const)('applies the %s outer border', outerBorder => {
    const {getByTestId} = render(
      <GridlineGroup outerBorder={outerBorder}>
        <GridlineGroup.Item>Item</GridlineGroup.Item>
      </GridlineGroup>,
    )

    expect(getByTestId(GridlineGroup.testIds.root)).toHaveClass('GridlineGroup__container')
    if (outerBorder === 'block' || outerBorder === 'all') {
      expect(getByTestId(GridlineGroup.testIds.root)).toHaveClass('GridlineGroup--outerBorder-block')
    } else {
      expect(getByTestId(GridlineGroup.testIds.root)).not.toHaveClass('GridlineGroup--outerBorder-block')
    }
    if (outerBorder === 'inline' || outerBorder === 'all') {
      expect(getByTestId(GridlineGroup.testIds.grid)).toHaveClass('GridlineGroup--outerBorder-inline')
    } else {
      expect(getByTestId(GridlineGroup.testIds.grid)).not.toHaveClass('GridlineGroup--outerBorder-inline')
    }
  })

  it('frames the group by default', () => {
    const {getByTestId} = render(
      <GridlineGroup>
        <GridlineGroup.Item>Item</GridlineGroup.Item>
      </GridlineGroup>,
    )

    expect(getByTestId(GridlineGroup.testIds.root)).toHaveClass('GridlineGroup--outerBorder-block')
    expect(getByTestId(GridlineGroup.testIds.grid)).toHaveClass(
      'GridlineGroup--outerBorder-inline',
      'GridlineGroup--contained',
    )
  })

  it('can omit outer borders when the surrounding layout supplies them', () => {
    const {getByTestId} = render(
      <GridlineGroup outerBorder="none">
        <GridlineGroup.Item>Item</GridlineGroup.Item>
      </GridlineGroup>,
    )

    expect(getByTestId(GridlineGroup.testIds.root).className).not.toMatch(/outerBorder/)
    expect(getByTestId(GridlineGroup.testIds.grid).className).not.toMatch(/outerBorder/)
  })

  it('applies root props to the frame and fullWidth to the inner grid', () => {
    const {getByTestId} = render(
      <GridlineGroup as="section" id="resources" className="custom" style={{color: 'red'}} fullWidth>
        <GridlineGroup.Item>Item</GridlineGroup.Item>
      </GridlineGroup>,
    )
    const root = getByTestId(GridlineGroup.testIds.root)
    const grid = getByTestId(GridlineGroup.testIds.grid)

    expect(root.tagName).toBe('SECTION')
    expect(root).toHaveAttribute('id', 'resources')
    expect(root).toHaveClass('custom')
    expect(root).toHaveStyle({color: 'rgb(255, 0, 0)'})
    expect(grid.parentElement).toBe(root)
    expect(grid).toHaveClass('Grid--full-width')
    expect(grid).not.toHaveClass('GridlineGroup--contained', 'custom')
  })

  it.each([
    {
      name: 'three equal columns',
      spans: [4, 4, 4, 4, 4, 4],
      flushEnd: [false, false, true, false, false, true],
      lastRow: [false, false, false, true, true, true],
    },
    {
      name: 'an incomplete last row',
      spans: [4, 4, 4, 4, 4],
      flushEnd: [false, false, true, false, false],
      lastRow: [false, false, false, true, true],
    },
    {
      name: 'mixed spans',
      spans: [8, 4, 4, 8],
      flushEnd: [false, true, false, true],
      lastRow: [false, false, true, true],
    },
    {
      name: 'a span that wraps before reaching the end',
      spans: [8, 6],
      flushEnd: [false, false],
      lastRow: [false, true],
    },
  ] as const)('hides outer lines for $name', ({spans, flushEnd, lastRow}) => {
    const {getAllByTestId} = render(
      <GridlineGroup>
        {spans.map((span, index) => (
          <GridlineGroup.Item key={index} span={span}>
            Item
          </GridlineGroup.Item>
        ))}
      </GridlineGroup>,
    )

    const items = getAllByTestId(GridlineGroup.testIds.item)

    expect(items.map(item => item.classList.contains('GridlineGroup__item--xsmall-flushEnd'))).toEqual(flushEnd)
    expect(items.map(item => item.classList.contains('GridlineGroup__item--xsmall-lastRow'))).toEqual(lastRow)
  })

  it('updates outer lines only at breakpoints where the layout changes', () => {
    const {getAllByTestId} = render(
      <GridlineGroup>
        <GridlineGroup.Item span={{xsmall: 12, large: 6}}>One</GridlineGroup.Item>
        <GridlineGroup.Item span={{xsmall: 12, large: 6}}>Two</GridlineGroup.Item>
      </GridlineGroup>,
    )

    const edgeClasses = getAllByTestId(GridlineGroup.testIds.item).map(item =>
      Array.from(item.classList).filter(className => className.startsWith('GridlineGroup__item--')),
    )

    expect(edgeClasses).toEqual([
      [
        'GridlineGroup__item--xsmall-flushEnd',
        'GridlineGroup__item--large-notFlushEnd',
        'GridlineGroup__item--large-lastRow',
      ],
      ['GridlineGroup__item--xsmall-flushEnd', 'GridlineGroup__item--xsmall-lastRow'],
    ])
  })

  it('accounts for explicit start columns and items wrapped in fragments', () => {
    const {getAllByTestId} = render(
      <GridlineGroup>
        <>
          <GridlineGroup.Item span={3} start={4}>
            One
          </GridlineGroup.Item>
          <GridlineGroup.Item span={6} start={7}>
            Two
          </GridlineGroup.Item>
        </>
        <GridlineGroup.Item span={6} start={1}>
          Three
        </GridlineGroup.Item>
      </GridlineGroup>,
    )

    const [first, second, third] = getAllByTestId(GridlineGroup.testIds.item)

    expect(first.className).not.toMatch(/flushEnd|lastRow/)
    expect(second).toHaveClass('GridlineGroup__item--xsmall-flushEnd')
    expect(second.className).not.toMatch(/lastRow/)
    expect(third).toHaveClass('GridlineGroup__item--xsmall-lastRow')
  })

  it.each([undefined, false])('leaves content unwrapped when enableAnimation is %s', enableAnimation => {
    const {container, getByTestId, getByRole} = render(
      <GridlineGroup enableAnimation={enableAnimation} initialAnimationDelay={400}>
        <GridlineGroup.Item>
          <a href="https://github.com">One</a>
        </GridlineGroup.Item>
      </GridlineGroup>,
    )

    expect(container.firstElementChild).toBe(getByTestId(GridlineGroup.testIds.root))
    expect(getByRole('link').parentElement).toBe(getByTestId(GridlineGroup.testIds.item))
    expect(container.querySelector('.GridlineGroup__content')).not.toBeInTheDocument()
    expect(getByTestId(GridlineGroup.testIds.item)).not.toHaveClass('GridlineGroup__item--animated')
    expect(getByTestId(GridlineGroup.testIds.item).style.animationDelay).toBe('')
    expect(getByTestId(GridlineGroup.testIds.root)).not.toHaveAttribute('initialAnimationDelay')
  })

  it('staggers each cell and its content together without moving the gridlines', () => {
    const {getByTestId, getAllByTestId} = render(
      <GridlineGroup enableAnimation>
        <>
          <GridlineGroup.Item span={4}>
            <a href="https://github.com">One</a>
          </GridlineGroup.Item>
          <GridlineGroup.Item span={4}>
            <a href="https://github.com">Two</a>
          </GridlineGroup.Item>
        </>
        <GridlineGroup.Item span={4}>
          <a href="https://github.com">Three</a>
        </GridlineGroup.Item>
      </GridlineGroup>,
    )

    const root = getByTestId(GridlineGroup.testIds.root)
    const content = root.querySelectorAll<HTMLElement>('.GridlineGroup__content')
    const items = getAllByTestId(GridlineGroup.testIds.item)

    expect(getByTestId(GridlineGroup.testIds.grid).children).toHaveLength(3)
    expect(content).toHaveLength(3)
    expect(items.map(item => item.style.animationDelay)).toEqual(['0ms', '100ms', '200ms'])
    for (const [index, item] of items.entries()) {
      expect(item).toHaveClass('GridlineGroup__item--animated')
      expect(content[index].parentElement).toBe(item)
      expect(content[index]).toContainElement(item.querySelector('a'))
    }
    expect(items[2]).toHaveClass('GridlineGroup__item--xsmall-flushEnd', 'GridlineGroup__item--xsmall-lastRow')
  })

  it('animates and staggers newly added items', () => {
    const {getByTestId, rerender} = render(
      <GridlineGroup enableAnimation initialAnimationDelay={400}>
        <GridlineGroup.Item key="one" span={6}>
          One
        </GridlineGroup.Item>
      </GridlineGroup>,
    )

    rerender(
      <GridlineGroup enableAnimation initialAnimationDelay={400}>
        <GridlineGroup.Item key="one" span={6}>
          One
        </GridlineGroup.Item>
        <GridlineGroup.Item key="two" span={6}>
          Two
        </GridlineGroup.Item>
      </GridlineGroup>,
    )

    const items = getByTestId(GridlineGroup.testIds.grid).children
    expect(items[1]).toHaveStyle({animationDelay: '500ms'})
    expect(items[1]).toHaveClass('GridlineGroup__item--animated')
  })

  it('delays the staggered entrance', () => {
    const {getByTestId, getAllByTestId, rerender} = render(
      <GridlineGroup enableAnimation initialAnimationDelay={400}>
        <GridlineGroup.Item>One</GridlineGroup.Item>
        <GridlineGroup.Item>Two</GridlineGroup.Item>
      </GridlineGroup>,
    )

    const root = getByTestId(GridlineGroup.testIds.root)
    const items = getAllByTestId(GridlineGroup.testIds.item)
    expect(items.map(item => item.style.animationDelay)).toEqual(['400ms', '500ms'])
    expect(root).not.toHaveAttribute('initialAnimationDelay')

    rerender(
      <GridlineGroup enableAnimation initialAnimationDelay={0}>
        <GridlineGroup.Item>One</GridlineGroup.Item>
        <GridlineGroup.Item>Two</GridlineGroup.Item>
      </GridlineGroup>,
    )
    expect(items.map(item => item.style.animationDelay)).toEqual(['0ms', '100ms'])
  })

  it('updates delays when existing keyed items are reordered', () => {
    const {getAllByTestId, rerender} = render(
      <GridlineGroup enableAnimation initialAnimationDelay={400}>
        <GridlineGroup.Item key="one">One</GridlineGroup.Item>
        <GridlineGroup.Item key="two">Two</GridlineGroup.Item>
      </GridlineGroup>,
    )
    const [first, second] = getAllByTestId(GridlineGroup.testIds.item)

    rerender(
      <GridlineGroup enableAnimation initialAnimationDelay={400}>
        <GridlineGroup.Item key="two">Two</GridlineGroup.Item>
        <GridlineGroup.Item key="one">One</GridlineGroup.Item>
      </GridlineGroup>,
    )

    expect(getAllByTestId(GridlineGroup.testIds.item)).toEqual([second, first])
    expect(second).toHaveStyle({animationDelay: '400ms'})
    expect(first).toHaveStyle({animationDelay: '500ms'})
  })

  it('removes entrance styling when animation is disabled and preserves item styles', () => {
    const {getByTestId, getByRole, rerender} = render(
      <GridlineGroup enableAnimation initialAnimationDelay={400}>
        <GridlineGroup.Item style={{color: 'red'}}>
          <a href="https://github.com">One</a>
        </GridlineGroup.Item>
      </GridlineGroup>,
    )
    expect(getByTestId(GridlineGroup.testIds.item)).toHaveStyle({color: 'rgb(255, 0, 0)', animationDelay: '400ms'})

    rerender(
      <GridlineGroup enableAnimation={false} initialAnimationDelay={400}>
        <GridlineGroup.Item style={{color: 'red'}}>
          <a href="https://github.com">One</a>
        </GridlineGroup.Item>
      </GridlineGroup>,
    )

    const item = getByTestId(GridlineGroup.testIds.item)
    expect(item).toHaveStyle({color: 'rgb(255, 0, 0)'})
    expect(item.style.animationDelay).toBe('')
    expect(item).not.toHaveClass('GridlineGroup__item--animated')
    expect(getByRole('link').parentElement).toBe(item)
  })

  it.each([false, true])('has no a11y violations with enableAnimation=%s', async enableAnimation => {
    const {container} = render(
      <GridlineGroup enableAnimation={enableAnimation}>
        <GridlineGroup.Item span={6}>
          <a href="https://github.com">One</a>
        </GridlineGroup.Item>
        <GridlineGroup.Item span={6}>
          <a href="https://github.com/features">Two</a>
        </GridlineGroup.Item>
      </GridlineGroup>,
    )

    expect(await axe(container)).toHaveNoViolations()
  })
})
