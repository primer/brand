import defaultAnatomyJpeg from './images/pillar-default-anatomy.jpeg'
import defaultAnatomyWebp from './images/pillar-default-anatomy.webp'
import defaultAnatomyWebp2x from './images/pillar-default-anatomy-2x.webp'
import defaultAnatomyWebpLarge from './images/pillar-default-anatomy-large.webp'
import statisticMonoJpeg from './images/pillar-statistic-mono.jpeg'
import statisticMonoWebp from './images/pillar-statistic-mono.webp'
import statisticMonoWebp2x from './images/pillar-statistic-mono-2x.webp'
import statisticMonoWebpLarge from './images/pillar-statistic-mono-large.webp'
import statisticSansJpeg from './images/pillar-statistic-sans.jpeg'
import statisticSansWebp from './images/pillar-statistic-sans.webp'
import statisticSansWebp2x from './images/pillar-statistic-sans-2x.webp'
import statisticSansWebpLarge from './images/pillar-statistic-sans-large.webp'
import balancedGroupJpeg from './images/pillar-balanced-group.jpeg'
import balancedGroupWebp from './images/pillar-balanced-group.webp'
import balancedGroupWebp2x from './images/pillar-balanced-group-2x.webp'
import balancedGroupWebpLarge from './images/pillar-balanced-group-large.webp'
import unevenCopyJpeg from './images/pillar-uneven-copy.jpeg'
import unevenCopyWebp from './images/pillar-uneven-copy.webp'
import unevenCopyWebp2x from './images/pillar-uneven-copy-2x.webp'
import unevenCopyWebpLarge from './images/pillar-uneven-copy-large.webp'
import missingIconJpeg from './images/pillar-missing-icon.jpeg'
import missingIconWebp from './images/pillar-missing-icon.webp'
import missingIconWebp2x from './images/pillar-missing-icon-2x.webp'
import missingIconWebpLarge from './images/pillar-missing-icon-large.webp'
import startAlignedJpeg from './images/pillar-start-aligned.jpeg'
import startAlignedWebp from './images/pillar-start-aligned.webp'
import startAlignedWebp2x from './images/pillar-start-aligned-2x.webp'
import startAlignedWebpLarge from './images/pillar-start-aligned-large.webp'
import centerAlignedJpeg from './images/pillar-center-aligned.jpeg'
import centerAlignedWebp from './images/pillar-center-aligned.webp'
import centerAlignedWebp2x from './images/pillar-center-aligned-2x.webp'
import centerAlignedWebpLarge from './images/pillar-center-aligned-large.webp'

const illustrations = {
  defaultAnatomy: [defaultAnatomyJpeg, defaultAnatomyWebp, defaultAnatomyWebp2x, defaultAnatomyWebpLarge],
  statisticMono: [statisticMonoJpeg, statisticMonoWebp, statisticMonoWebp2x, statisticMonoWebpLarge],
  statisticSans: [statisticSansJpeg, statisticSansWebp, statisticSansWebp2x, statisticSansWebpLarge],
  balancedGroup: [balancedGroupJpeg, balancedGroupWebp, balancedGroupWebp2x, balancedGroupWebpLarge],
  unevenCopy: [unevenCopyJpeg, unevenCopyWebp, unevenCopyWebp2x, unevenCopyWebpLarge],
  missingIcon: [missingIconJpeg, missingIconWebp, missingIconWebp2x, missingIconWebpLarge],
  startAligned: [startAlignedJpeg, startAlignedWebp, startAlignedWebp2x, startAlignedWebpLarge],
  centerAligned: [centerAlignedJpeg, centerAlignedWebp, centerAlignedWebp2x, centerAlignedWebpLarge],
}

export default function PillarIllustration({example, alt}: {example: keyof typeof illustrations; alt: string}) {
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
