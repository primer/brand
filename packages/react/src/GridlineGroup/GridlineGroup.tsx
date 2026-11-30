import React from 'react'
import {clsx} from 'clsx'

import {Grid, type GridProps} from '../Grid'
import {useGridlineGroup} from './useGridlineGroup'

/**
 * Design tokens
 */
import '@primer/brand-primitives/lib/design-tokens/css/tokens/functional/components/gridline-group/colors-with-modes.css'
import '@primer/brand-primitives/lib/design-tokens/css/tokens/functional/animation/base.css'

/** * Main Stylesheet (as a CSS Module) */
import styles from './GridlineGroup.module.css'

export const GridlineGroupOuterBorders = ['none', 'inline', 'block', 'all'] as const
type GridlineGroupOuterBorder = (typeof GridlineGroupOuterBorders)[number]

const testIds = {
  root: 'GridlineGroup',
  get grid() {
    return `${this.root}__grid`
  },
  get item() {
    return `${this.root}__item`
  },
}

export type GridlineGroupProps = Omit<GridProps, 'columnGap' | 'rowGap' | 'enableGutters' | 'enableOverlay'> & {
  /**
   * Controls the outer lines when the surrounding layout already provides a border.
   */
  outerBorder?: GridlineGroupOuterBorder
  /**
   * Enables staggered entrance animations for items and their gridlines.
   */
  enableAnimation?: boolean
  /**
   * Delays the first item's entrance in milliseconds when enableAnimation is true.
   */
  initialAnimationDelay?: number
}

function GridlineGroupRoot({
  outerBorder = 'all',
  enableAnimation = false,
  initialAnimationDelay = 0,
  fullWidth = false,
  as = 'div',
  className,
  style,
  children,
  'data-testid': testId,
  ...rest
}: GridlineGroupProps) {
  const {items} = useGridlineGroup({children, Item: GridlineGroupItem, enableAnimation, initialAnimationDelay})
  const Component = as

  return (
    <Component
      className={clsx(
        styles.GridlineGroup__container,
        (outerBorder === 'all' || outerBorder === 'block') && styles['GridlineGroup--outerBorder-block'],
        className,
      )}
      style={style}
      data-testid={testId || testIds.root}
      {...(rest as React.HTMLAttributes<HTMLElement>)}
    >
      <Grid
        as="div"
        fullWidth={fullWidth}
        columnGap="none"
        rowGap="none"
        enableGutters={false}
        className={clsx(
          styles.GridlineGroup,
          !fullWidth && styles['GridlineGroup--contained'],
          (outerBorder === 'all' || outerBorder === 'inline') && styles['GridlineGroup--outerBorder-inline'],
        )}
        data-testid={testIds.grid}
      >
        {items}
      </Grid>
    </Component>
  )
}

export type GridlineGroupItemProps = React.ComponentProps<typeof Grid.Column>

function GridlineGroupItem({className, ...rest}: GridlineGroupItemProps) {
  return <Grid.Column className={clsx(styles.GridlineGroup__item, className)} data-testid={testIds.item} {...rest} />
}

/**
 * Use GridlineGroup to separate items in a grid with continuous lines.
 * @see https://primer.style/brand/components/GridlineGroup
 * @example
 *   <GridlineGroup>
 *     <GridlineGroup.Item span={{xsmall: 12, large: 4}}>...</GridlineGroup.Item>
 *   </GridlineGroup>
 */
export const GridlineGroup = Object.assign(GridlineGroupRoot, {
  Item: GridlineGroupItem,
  testIds,
})
