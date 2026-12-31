import overview from './images/button-group-overview.jpeg'
import overviewWebp from './images/button-group-overview.webp'
import overviewWebp2x from './images/button-group-overview-2x.webp'
import overviewWebpLarge from './images/button-group-overview-large.webp'
import primarySecondary from './images/button-group-primary-secondary.jpeg'
import primarySecondaryWebp from './images/button-group-primary-secondary.webp'
import primarySecondaryWebp2x from './images/button-group-primary-secondary-2x.webp'
import primarySecondaryWebpLarge from './images/button-group-primary-secondary-large.webp'
import multiplePrimary from './images/button-group-multiple-primary.jpeg'
import multiplePrimaryWebp from './images/button-group-multiple-primary.webp'
import multiplePrimaryWebp2x from './images/button-group-multiple-primary-2x.webp'
import multiplePrimaryWebpLarge from './images/button-group-multiple-primary-large.webp'
import primaryFirst from './images/button-group-primary-first.jpeg'
import primaryFirstWebp from './images/button-group-primary-first.webp'
import primaryFirstWebp2x from './images/button-group-primary-first-2x.webp'
import primaryFirstWebpLarge from './images/button-group-primary-first-large.webp'
import primaryLast from './images/button-group-primary-last.jpeg'
import primaryLastWebp from './images/button-group-primary-last.webp'
import primaryLastWebp2x from './images/button-group-primary-last-2x.webp'
import primaryLastWebpLarge from './images/button-group-primary-last-large.webp'
import stacked from './images/button-group-stacked.jpeg'
import stackedWebp from './images/button-group-stacked.webp'
import stackedWebp2x from './images/button-group-stacked-2x.webp'
import stackedWebpLarge from './images/button-group-stacked-large.webp'
import wrappedLabels from './images/button-group-wrapped-labels.jpeg'
import wrappedLabelsWebp from './images/button-group-wrapped-labels.webp'
import wrappedLabelsWebp2x from './images/button-group-wrapped-labels-2x.webp'
import wrappedLabelsWebpLarge from './images/button-group-wrapped-labels-large.webp'

const illustrations = {
  overview: [overview, overviewWebp, overviewWebp2x, overviewWebpLarge],
  primarySecondary: [primarySecondary, primarySecondaryWebp, primarySecondaryWebp2x, primarySecondaryWebpLarge],
  multiplePrimary: [multiplePrimary, multiplePrimaryWebp, multiplePrimaryWebp2x, multiplePrimaryWebpLarge],
  primaryFirst: [primaryFirst, primaryFirstWebp, primaryFirstWebp2x, primaryFirstWebpLarge],
  primaryLast: [primaryLast, primaryLastWebp, primaryLastWebp2x, primaryLastWebpLarge],
  stacked: [stacked, stackedWebp, stackedWebp2x, stackedWebpLarge],
  wrappedLabels: [wrappedLabels, wrappedLabelsWebp, wrappedLabelsWebp2x, wrappedLabelsWebpLarge],
}

export default function ButtonGroupIllustration({example, alt}: {example: keyof typeof illustrations; alt: string}) {
  const [jpeg, webp, webp2x, webpLarge] = illustrations[example]
  const isOverview = example === 'overview'
  const size = `min(100vw, ${webpLarge.width / 2}px)`

  return (
    <picture>
      <source
        type="image/webp"
        srcSet={[webp, webp2x, webpLarge].map(image => `${image.src} ${image.width}w`).join(', ')}
        sizes={isOverview ? size : `auto, ${size}`}
      />
      <img
        src={jpeg.src}
        alt={alt}
        width={jpeg.width}
        height={jpeg.height}
        style={{width: '100%', height: 'auto'}}
        loading={isOverview ? 'eager' : 'lazy'}
      />
    </picture>
  )
}
