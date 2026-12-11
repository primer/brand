import {type PropsWithChildren} from 'react'
import {Heading as HeadingComponent, type HeadingProps} from '../../Heading'
import {useFeatureComparisonTableContext, testIds} from '../FeatureComparisonTableContext'

export type FeatureComparisonTableHeadingProps = PropsWithChildren<Omit<HeadingProps, 'ref'>>

export const FeatureComparisonTableHeading = (props: FeatureComparisonTableHeadingProps) => {
  const {children, as = 'h2', size = '6', id, ...rest} = props
  const {instanceId} = useFeatureComparisonTableContext()

  return (
    <HeadingComponent as={as} size={size} data-testid={testIds.heading} id={id || `${instanceId}-heading`} {...rest}>
      {children}
    </HeadingComponent>
  )
}
