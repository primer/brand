import React from 'react'
import {clsx} from 'clsx'

import type {GridColumnIndex} from '../Grid'
import {BreakpointSize} from '../hooks/useWindowSize'
import {isFragmentElement} from '../utils/isFragmentElement'
import styles from './GridlineGroup.module.css'

const breakpoints = Object.values(BreakpointSize)
type Breakpoint = BreakpointSize

type ResponsiveColumnIndex = GridColumnIndex | Partial<Record<Breakpoint, GridColumnIndex>>

type GridlineGroupItemPlacementProps = {
  children?: React.ReactNode
  className?: string
  style?: React.CSSProperties
  span?: ResponsiveColumnIndex
  start?: ResponsiveColumnIndex
}

type ItemEdges = {
  isFlushEnd: boolean
  isLastRow: boolean
}

const columnCount = 12

type UseGridlineGroupProps = {
  children: React.ReactNode
  enableAnimation: boolean
  initialAnimationDelay: number
  /** Passed in to avoid a circular import with GridlineGroup.tsx */
  Item: React.ElementType
}

/**
 * Internal hook used by GridlineGroup to place items and hide lines on the outer edges.
 * Returns the direct `Item` children (fragments flattened) with their edge classes applied.
 * @private
 * @internal
 */
export function useGridlineGroup({children, Item, enableAnimation, initialAnimationDelay}: UseGridlineGroupProps) {
  const flattenChildren = (nodes: React.ReactNode): React.ReactNode[] =>
    React.Children.toArray(nodes).flatMap(node =>
      isFragmentElement(node)
        ? flattenChildren(node.props.children).map(child =>
            React.isValidElement(child) ? React.cloneElement(child, {key: `${node.key}${child.key}`}) : child,
          )
        : node,
    )

  /**
   * Find which items sit on the outer edges at each breakpoint.
   * Returns one entry per item, each containing the edges for every breakpoint in `breakpoints` order.
   */
  const getEdges = (items: GridlineGroupItemPlacementProps[]): ItemEdges[][] => {
    const edges: ItemEdges[][] = items.map(() => [])

    for (const breakpointIndex of breakpoints.keys()) {
      const placed = items.map(({span, start}) => {
        let resolvedSpan: number = typeof span === 'number' ? span : columnCount
        let resolvedStart: number | undefined = typeof start === 'number' ? start : undefined

        // Grid's responsive span classes reset `grid-column-start`, so a later span clears an earlier start.
        for (const breakpoint of breakpoints.slice(0, breakpointIndex + 1)) {
          if (typeof span === 'object' && span[breakpoint]) {
            resolvedSpan = span[breakpoint]
            resolvedStart = undefined
          }
          if (typeof start === 'object' && start[breakpoint]) {
            resolvedStart = start[breakpoint]
          }
        }

        return {span: Math.min(resolvedSpan, columnCount), start: resolvedStart}
      })

      let row = 0
      let column = 0
      const rows: number[] = []
      const ends: number[] = []

      for (const item of placed) {
        if (item.start !== undefined) {
          if (item.start - 1 < column) row++
          column = item.start - 1
        } else if (column + item.span > columnCount) {
          row++
          column = 0
        }

        rows.push(row)
        ends.push(column + item.span)
        column += item.span
      }

      for (const itemIndex of placed.keys()) {
        edges[itemIndex].push({
          isFlushEnd: ends[itemIndex] >= columnCount,
          isLastRow: rows[itemIndex] === row,
        })
      }
    }

    return edges
  }

  // Hides lines on the outer edges per breakpoint, emitting a class only when an edge changes from the previous breakpoint.
  const getEdgeClasses = (itemEdges: ItemEdges[]) => {
    let previous: ItemEdges = {isFlushEnd: false, isLastRow: false}

    return itemEdges.flatMap((current, breakpointIndex) => {
      const breakpoint = breakpoints[breakpointIndex]
      const classes = [
        current.isFlushEnd !== previous.isFlushEnd &&
          styles[`GridlineGroup__item--${breakpoint}-${current.isFlushEnd ? 'flushEnd' : 'notFlushEnd'}`],
        current.isLastRow !== previous.isLastRow &&
          styles[`GridlineGroup__item--${breakpoint}-${current.isLastRow ? 'lastRow' : 'notLastRow'}`],
      ]
      previous = current
      return classes
    })
  }

  const itemElements = flattenChildren(children).filter(
    (child): child is React.ReactElement<GridlineGroupItemPlacementProps> =>
      React.isValidElement(child) && child.type === Item,
  )
  const edges = getEdges(itemElements.map(item => item.props))

  const items = itemElements.map((item, index) =>
    React.cloneElement(item, {
      className: clsx(
        item.props.className,
        getEdgeClasses(edges[index]),
        enableAnimation && styles['GridlineGroup__item--animated'],
      ),
      style: enableAnimation
        ? {...item.props.style, animationDelay: `${initialAnimationDelay + index * 100}ms`}
        : item.props.style,
      children: enableAnimation ? (
        <div className={styles.GridlineGroup__content}>{item.props.children}</div>
      ) : (
        item.props.children
      ),
    }),
  )

  return {items}
}
