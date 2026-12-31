import anatomyJpeg from './images/card-anatomy.jpeg'
import anatomyWebp from './images/card-anatomy.webp'
import anatomyWebp2x from './images/card-anatomy-2x.webp'
import anatomyWebpLarge from './images/card-anatomy-large.webp'
import customerStoryJpeg from './images/card-customer-story.jpeg'
import customerStoryWebp from './images/card-customer-story.webp'
import customerStoryWebp2x from './images/card-customer-story-2x.webp'
import customerStoryWebpLarge from './images/card-customer-story-large.webp'
import imageCardJpeg from './images/card-image.jpeg'
import imageCardWebp from './images/card-image.webp'
import imageCardWebp2x from './images/card-image-2x.webp'
import imageCardWebpLarge from './images/card-image-large.webp'
import usageDoJpeg from './images/card-usage-do.jpeg'
import usageDoWebp from './images/card-usage-do.webp'
import usageDoWebp2x from './images/card-usage-do-2x.webp'
import usageDoWebpLarge from './images/card-usage-do-large.webp'
import usageDontJpeg from './images/card-usage-dont.jpeg'
import usageDontWebp from './images/card-usage-dont.webp'
import usageDontWebp2x from './images/card-usage-dont-2x.webp'
import usageDontWebpLarge from './images/card-usage-dont-large.webp'
import lengthDontJpeg from './images/card-length-dont.jpeg'
import lengthDontWebp from './images/card-length-dont.webp'
import lengthDontWebp2x from './images/card-length-dont-2x.webp'
import lengthDontWebpLarge from './images/card-length-dont-large.webp'
import imageDoJpeg from './images/card-image-do.jpeg'
import imageDoWebp from './images/card-image-do.webp'
import imageDoWebp2x from './images/card-image-do-2x.webp'
import imageDoWebpLarge from './images/card-image-do-large.webp'
import imageDontJpeg from './images/card-image-dont.jpeg'
import imageDontWebp from './images/card-image-dont.webp'
import imageDontWebp2x from './images/card-image-dont-2x.webp'
import imageDontWebpLarge from './images/card-image-dont-large.webp'
import alignmentDontJpeg from './images/card-alignment-dont.jpeg'
import alignmentDontWebp from './images/card-alignment-dont.webp'
import alignmentDontWebp2x from './images/card-alignment-dont-2x.webp'
import alignmentDontWebpLarge from './images/card-alignment-dont-large.webp'
import visualDontJpeg from './images/card-visual-dont.jpeg'
import visualDontWebp from './images/card-visual-dont.webp'
import visualDontWebp2x from './images/card-visual-dont-2x.webp'
import visualDontWebpLarge from './images/card-visual-dont-large.webp'
import largeAnatomyJpeg from './images/card-large-anatomy.jpeg'
import largeAnatomyWebp from './images/card-large-anatomy.webp'
import largeAnatomyWebp2x from './images/card-large-anatomy-2x.webp'
import largeAnatomyWebpLarge from './images/card-large-anatomy-large.webp'
import largeCarouselJpeg from './images/card-large-carousel.jpeg'
import largeCarouselWebp from './images/card-large-carousel.webp'
import largeCarouselWebp2x from './images/card-large-carousel-2x.webp'
import largeCarouselWebpLarge from './images/card-large-carousel-large.webp'
import largeModalJpeg from './images/card-large-modal.jpeg'
import largeModalWebp from './images/card-large-modal.webp'
import largeModalWebp2x from './images/card-large-modal-2x.webp'
import largeModalWebpLarge from './images/card-large-modal-large.webp'

const illustrations = {
  anatomy: [anatomyJpeg, anatomyWebp, anatomyWebp2x, anatomyWebpLarge],
  customerStory: [customerStoryJpeg, customerStoryWebp, customerStoryWebp2x, customerStoryWebpLarge],
  imageCard: [imageCardJpeg, imageCardWebp, imageCardWebp2x, imageCardWebpLarge],
  iconGroup: [usageDoJpeg, usageDoWebp, usageDoWebp2x, usageDoWebpLarge],
  isolatedCard: [usageDontJpeg, usageDontWebp, usageDontWebp2x, usageDontWebpLarge],
  unevenCopy: [lengthDontJpeg, lengthDontWebp, lengthDontWebp2x, lengthDontWebpLarge],
  imageGroup: [imageDoJpeg, imageDoWebp, imageDoWebp2x, imageDoWebpLarge],
  mismatchedImages: [imageDontJpeg, imageDontWebp, imageDontWebp2x, imageDontWebpLarge],
  centerAligned: [alignmentDontJpeg, alignmentDontWebp, alignmentDontWebp2x, alignmentDontWebpLarge],
  twoVisuals: [visualDontJpeg, visualDontWebp, visualDontWebp2x, visualDontWebpLarge],
  largeAnatomy: [largeAnatomyJpeg, largeAnatomyWebp, largeAnatomyWebp2x, largeAnatomyWebpLarge],
  largeCarousel: [largeCarouselJpeg, largeCarouselWebp, largeCarouselWebp2x, largeCarouselWebpLarge],
  largeModal: [largeModalJpeg, largeModalWebp, largeModalWebp2x, largeModalWebpLarge],
}

export default function CardIllustration({example, alt}: {example: keyof typeof illustrations; alt: string}) {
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
