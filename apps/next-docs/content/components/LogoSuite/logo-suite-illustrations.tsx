import anatomyJpeg from './images/logo-suite-anatomy.jpeg'
import anatomyWebp from './images/logo-suite-anatomy.webp'
import anatomyWebp2x from './images/logo-suite-anatomy-2x.webp'
import anatomyWebpLarge from './images/logo-suite-anatomy-large.webp'
import balancedJpeg from './images/logo-suite-balanced-arrangement.jpeg'
import balancedWebp from './images/logo-suite-balanced-arrangement.webp'
import balancedWebp2x from './images/logo-suite-balanced-arrangement-2x.webp'
import balancedWebpLarge from './images/logo-suite-balanced-arrangement-large.webp'
import crowdedJpeg from './images/logo-suite-crowded-arrangement.jpeg'
import crowdedWebp from './images/logo-suite-crowded-arrangement.webp'
import crowdedWebp2x from './images/logo-suite-crowded-arrangement-2x.webp'
import crowdedWebpLarge from './images/logo-suite-crowded-arrangement-large.webp'
import monochromeJpeg from './images/logo-suite-monochrome.jpeg'
import monochromeWebp from './images/logo-suite-monochrome.webp'
import monochromeWebp2x from './images/logo-suite-monochrome-2x.webp'
import monochromeWebpLarge from './images/logo-suite-monochrome-large.webp'
import mixedColorsJpeg from './images/logo-suite-mixed-colors.jpeg'
import mixedColorsWebp from './images/logo-suite-mixed-colors.webp'
import mixedColorsWebp2x from './images/logo-suite-mixed-colors-2x.webp'
import mixedColorsWebpLarge from './images/logo-suite-mixed-colors-large.webp'
import staticJpeg from './images/logo-suite-static.jpeg'
import staticWebp from './images/logo-suite-static.webp'
import staticWebp2x from './images/logo-suite-static-2x.webp'
import staticWebpLarge from './images/logo-suite-static-large.webp'
import takeoverJpeg from './images/logo-suite-takeover.jpeg'
import takeoverWebp from './images/logo-suite-takeover.webp'
import takeoverWebp2x from './images/logo-suite-takeover-2x.webp'
import takeoverWebpLarge from './images/logo-suite-takeover-large.webp'
import expressiveJpeg from './images/logo-suite-expressive.jpeg'
import expressiveWebp from './images/logo-suite-expressive.webp'
import expressiveWebp2x from './images/logo-suite-expressive-2x.webp'
import expressiveWebpLarge from './images/logo-suite-expressive-large.webp'
import headingJpeg from './images/logo-suite-heading.jpeg'
import headingWebp from './images/logo-suite-heading.webp'
import headingWebp2x from './images/logo-suite-heading-2x.webp'
import headingWebpLarge from './images/logo-suite-heading-large.webp'

const illustrations = {
  anatomy: [anatomyJpeg, anatomyWebp, anatomyWebp2x, anatomyWebpLarge],
  balanced: [balancedJpeg, balancedWebp, balancedWebp2x, balancedWebpLarge],
  crowded: [crowdedJpeg, crowdedWebp, crowdedWebp2x, crowdedWebpLarge],
  monochrome: [monochromeJpeg, monochromeWebp, monochromeWebp2x, monochromeWebpLarge],
  mixedColors: [mixedColorsJpeg, mixedColorsWebp, mixedColorsWebp2x, mixedColorsWebpLarge],
  staticLayout: [staticJpeg, staticWebp, staticWebp2x, staticWebpLarge],
  takeover: [takeoverJpeg, takeoverWebp, takeoverWebp2x, takeoverWebpLarge],
  expressive: [expressiveJpeg, expressiveWebp, expressiveWebp2x, expressiveWebpLarge],
  heading: [headingJpeg, headingWebp, headingWebp2x, headingWebpLarge],
}

export default function LogoSuiteIllustration({example, alt}: {example: keyof typeof illustrations; alt: string}) {
  const [jpeg, webp, webp2x, webpLarge] = illustrations[example]
  const isAnatomy = example === 'anatomy'
  const size = `min(100vw, ${webpLarge.width / 2}px)`

  return (
    <picture>
      <source
        type="image/webp"
        srcSet={[webp, webp2x, webpLarge].map(image => `${image.src} ${image.width}w`).join(', ')}
        sizes={isAnatomy ? size : `auto, ${size}`}
      />
      <img
        src={jpeg.src}
        alt={alt}
        width={jpeg.width}
        height={jpeg.height}
        style={{width: '100%', height: 'auto'}}
        loading={isAnatomy ? 'eager' : 'lazy'}
      />
    </picture>
  )
}
