import featureForwardJpeg from './images/hero-feature-forward.jpeg'
import featureForwardWebp from './images/hero-feature-forward.webp'
import featureForwardWebp2x from './images/hero-feature-forward-2x.webp'
import featureForwardWebpLarge from './images/hero-feature-forward-large.webp'
import defaultJpeg from './images/hero-default.jpeg'
import defaultWebp from './images/hero-default.webp'
import defaultWebp2x from './images/hero-default-2x.webp'
import defaultWebpLarge from './images/hero-default-large.webp'
import contentForwardJpeg from './images/hero-content-forward.jpeg'
import contentForwardWebp from './images/hero-content-forward.webp'
import contentForwardWebp2x from './images/hero-content-forward-2x.webp'
import contentForwardWebpLarge from './images/hero-content-forward-large.webp'
import detailJpeg from './images/hero-detail.jpeg'
import detailWebp from './images/hero-detail.webp'
import detailWebp2x from './images/hero-detail-2x.webp'
import detailWebpLarge from './images/hero-detail-large.webp'
import splitJpeg from './images/hero-split.jpeg'
import splitWebp from './images/hero-split.webp'
import splitWebp2x from './images/hero-split-2x.webp'
import splitWebpLarge from './images/hero-split-large.webp'
import withoutDescriptionJpeg from './images/hero-without-description.jpeg'
import withoutDescriptionWebp from './images/hero-without-description.webp'
import withoutDescriptionWebp2x from './images/hero-without-description-2x.webp'
import withoutDescriptionWebpLarge from './images/hero-without-description-large.webp'
import conciseCopyJpeg from './images/hero-concise-copy.jpeg'
import conciseCopyWebp from './images/hero-concise-copy.webp'
import conciseCopyWebp2x from './images/hero-concise-copy-2x.webp'
import conciseCopyWebpLarge from './images/hero-concise-copy-large.webp'
import longCopyJpeg from './images/hero-long-copy.jpeg'
import longCopyWebp from './images/hero-long-copy.webp'
import longCopyWebp2x from './images/hero-long-copy-2x.webp'
import longCopyWebpLarge from './images/hero-long-copy-large.webp'
import videoDemoJpeg from './images/hero-video-demo.jpeg'
import videoDemoWebp from './images/hero-video-demo.webp'
import videoDemoWebp2x from './images/hero-video-demo-2x.webp'
import videoDemoWebpLarge from './images/hero-video-demo-large.webp'
import containedDemoJpeg from './images/hero-contained-demo.jpeg'
import containedDemoWebp from './images/hero-contained-demo.webp'
import containedDemoWebp2x from './images/hero-contained-demo-2x.webp'
import containedDemoWebpLarge from './images/hero-contained-demo-large.webp'
import fullBleedDemoJpeg from './images/hero-full-bleed-demo.jpeg'
import fullBleedDemoWebp from './images/hero-full-bleed-demo.webp'
import fullBleedDemoWebp2x from './images/hero-full-bleed-demo-2x.webp'
import fullBleedDemoWebpLarge from './images/hero-full-bleed-demo-large.webp'
import modifiedSpacingJpeg from './images/hero-modified-spacing.jpeg'
import modifiedSpacingWebp from './images/hero-modified-spacing.webp'
import modifiedSpacingWebp2x from './images/hero-modified-spacing-2x.webp'
import modifiedSpacingWebpLarge from './images/hero-modified-spacing-large.webp'

const illustrations = {
  featureForward: [featureForwardJpeg, featureForwardWebp, featureForwardWebp2x, featureForwardWebpLarge],
  default: [defaultJpeg, defaultWebp, defaultWebp2x, defaultWebpLarge],
  contentForward: [contentForwardJpeg, contentForwardWebp, contentForwardWebp2x, contentForwardWebpLarge],
  detail: [detailJpeg, detailWebp, detailWebp2x, detailWebpLarge],
  split: [splitJpeg, splitWebp, splitWebp2x, splitWebpLarge],
  withoutDescription: [
    withoutDescriptionJpeg,
    withoutDescriptionWebp,
    withoutDescriptionWebp2x,
    withoutDescriptionWebpLarge,
  ],
  conciseCopy: [conciseCopyJpeg, conciseCopyWebp, conciseCopyWebp2x, conciseCopyWebpLarge],
  longCopy: [longCopyJpeg, longCopyWebp, longCopyWebp2x, longCopyWebpLarge],
  videoDemo: [videoDemoJpeg, videoDemoWebp, videoDemoWebp2x, videoDemoWebpLarge],
  containedDemo: [containedDemoJpeg, containedDemoWebp, containedDemoWebp2x, containedDemoWebpLarge],
  fullBleedDemo: [fullBleedDemoJpeg, fullBleedDemoWebp, fullBleedDemoWebp2x, fullBleedDemoWebpLarge],
  modifiedSpacing: [modifiedSpacingJpeg, modifiedSpacingWebp, modifiedSpacingWebp2x, modifiedSpacingWebpLarge],
}

export default function HeroIllustration({example, alt}: {example: keyof typeof illustrations; alt: string}) {
  const [jpeg, ...webps] = illustrations[example]

  return (
    <picture>
      <source
        type="image/webp"
        srcSet={webps.map(image => `${image.src} ${image.width}w`).join(', ')}
        sizes="auto, 100vw"
      />
      <img
        src={jpeg.src}
        alt={alt}
        width={jpeg.width}
        height={jpeg.height}
        style={{width: '100%', height: 'auto'}}
        loading="lazy"
      />
    </picture>
  )
}
