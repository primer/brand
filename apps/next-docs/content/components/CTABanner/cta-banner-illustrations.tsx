'use client'

import {useTheme} from '@primer/react-brand'

import anatomyLightJpeg from './images/cta-banner-anatomy-light.jpeg'
import anatomyLightWebp from './images/cta-banner-anatomy-light.webp'
import anatomyLightWebp2x from './images/cta-banner-anatomy-light-2x.webp'
import anatomyLightWebpLarge from './images/cta-banner-anatomy-light-large.webp'
import anatomyDarkJpeg from './images/cta-banner-anatomy-dark.jpeg'
import anatomyDarkWebp from './images/cta-banner-anatomy-dark.webp'
import anatomyDarkWebp2x from './images/cta-banner-anatomy-dark-2x.webp'
import anatomyDarkWebpLarge from './images/cta-banner-anatomy-dark-large.webp'
import placementDoLightJpeg from './images/cta-banner-placement-do-light.jpeg'
import placementDoLightWebp from './images/cta-banner-placement-do-light.webp'
import placementDoLightWebp2x from './images/cta-banner-placement-do-light-2x.webp'
import placementDoLightWebpLarge from './images/cta-banner-placement-do-light-large.webp'
import placementDoDarkJpeg from './images/cta-banner-placement-do-dark.jpeg'
import placementDoDarkWebp from './images/cta-banner-placement-do-dark.webp'
import placementDoDarkWebp2x from './images/cta-banner-placement-do-dark-2x.webp'
import placementDoDarkWebpLarge from './images/cta-banner-placement-do-dark-large.webp'
import placementDontLightJpeg from './images/cta-banner-placement-dont-light.jpeg'
import placementDontLightWebp from './images/cta-banner-placement-dont-light.webp'
import placementDontLightWebp2x from './images/cta-banner-placement-dont-light-2x.webp'
import placementDontLightWebpLarge from './images/cta-banner-placement-dont-light-large.webp'
import placementDontDarkJpeg from './images/cta-banner-placement-dont-dark.jpeg'
import placementDontDarkWebp from './images/cta-banner-placement-dont-dark.webp'
import placementDontDarkWebp2x from './images/cta-banner-placement-dont-dark-2x.webp'
import placementDontDarkWebpLarge from './images/cta-banner-placement-dont-dark-large.webp'
import backgroundDoLightJpeg from './images/cta-banner-background-do-light.jpeg'
import backgroundDoLightWebp from './images/cta-banner-background-do-light.webp'
import backgroundDoLightWebp2x from './images/cta-banner-background-do-light-2x.webp'
import backgroundDoLightWebpLarge from './images/cta-banner-background-do-light-large.webp'
import backgroundDoDarkJpeg from './images/cta-banner-background-do-dark.jpeg'
import backgroundDoDarkWebp from './images/cta-banner-background-do-dark.webp'
import backgroundDoDarkWebp2x from './images/cta-banner-background-do-dark-2x.webp'
import backgroundDoDarkWebpLarge from './images/cta-banner-background-do-dark-large.webp'
import backgroundDontLightJpeg from './images/cta-banner-background-dont-light.jpeg'
import backgroundDontLightWebp from './images/cta-banner-background-dont-light.webp'
import backgroundDontLightWebp2x from './images/cta-banner-background-dont-light-2x.webp'
import backgroundDontLightWebpLarge from './images/cta-banner-background-dont-light-large.webp'
import backgroundDontDarkJpeg from './images/cta-banner-background-dont-dark.jpeg'
import backgroundDontDarkWebp from './images/cta-banner-background-dont-dark.webp'
import backgroundDontDarkWebp2x from './images/cta-banner-background-dont-dark-2x.webp'
import backgroundDontDarkWebpLarge from './images/cta-banner-background-dont-dark-large.webp'
import gridDoLightJpeg from './images/cta-banner-grid-do-light.jpeg'
import gridDoLightWebp from './images/cta-banner-grid-do-light.webp'
import gridDoLightWebp2x from './images/cta-banner-grid-do-light-2x.webp'
import gridDoLightWebpLarge from './images/cta-banner-grid-do-light-large.webp'
import gridDoDarkJpeg from './images/cta-banner-grid-do-dark.jpeg'
import gridDoDarkWebp from './images/cta-banner-grid-do-dark.webp'
import gridDoDarkWebp2x from './images/cta-banner-grid-do-dark-2x.webp'
import gridDoDarkWebpLarge from './images/cta-banner-grid-do-dark-large.webp'
import gridDontLightJpeg from './images/cta-banner-grid-dont-light.jpeg'
import gridDontLightWebp from './images/cta-banner-grid-dont-light.webp'
import gridDontLightWebp2x from './images/cta-banner-grid-dont-light-2x.webp'
import gridDontLightWebpLarge from './images/cta-banner-grid-dont-light-large.webp'
import gridDontDarkJpeg from './images/cta-banner-grid-dont-dark.jpeg'
import gridDontDarkWebp from './images/cta-banner-grid-dont-dark.webp'
import gridDontDarkWebp2x from './images/cta-banner-grid-dont-dark-2x.webp'
import gridDontDarkWebpLarge from './images/cta-banner-grid-dont-dark-large.webp'

const illustrations = {
  anatomy: {
    light: [anatomyLightJpeg, anatomyLightWebp, anatomyLightWebp2x, anatomyLightWebpLarge],
    dark: [anatomyDarkJpeg, anatomyDarkWebp, anatomyDarkWebp2x, anatomyDarkWebpLarge],
  },
  placementDo: {
    light: [placementDoLightJpeg, placementDoLightWebp, placementDoLightWebp2x, placementDoLightWebpLarge],
    dark: [placementDoDarkJpeg, placementDoDarkWebp, placementDoDarkWebp2x, placementDoDarkWebpLarge],
  },
  placementDont: {
    light: [placementDontLightJpeg, placementDontLightWebp, placementDontLightWebp2x, placementDontLightWebpLarge],
    dark: [placementDontDarkJpeg, placementDontDarkWebp, placementDontDarkWebp2x, placementDontDarkWebpLarge],
  },
  backgroundDo: {
    light: [backgroundDoLightJpeg, backgroundDoLightWebp, backgroundDoLightWebp2x, backgroundDoLightWebpLarge],
    dark: [backgroundDoDarkJpeg, backgroundDoDarkWebp, backgroundDoDarkWebp2x, backgroundDoDarkWebpLarge],
  },
  backgroundDont: {
    light: [backgroundDontLightJpeg, backgroundDontLightWebp, backgroundDontLightWebp2x, backgroundDontLightWebpLarge],
    dark: [backgroundDontDarkJpeg, backgroundDontDarkWebp, backgroundDontDarkWebp2x, backgroundDontDarkWebpLarge],
  },
  gridDo: {
    light: [gridDoLightJpeg, gridDoLightWebp, gridDoLightWebp2x, gridDoLightWebpLarge],
    dark: [gridDoDarkJpeg, gridDoDarkWebp, gridDoDarkWebp2x, gridDoDarkWebpLarge],
  },
  gridDont: {
    light: [gridDontLightJpeg, gridDontLightWebp, gridDontLightWebp2x, gridDontLightWebpLarge],
    dark: [gridDontDarkJpeg, gridDontDarkWebp, gridDontDarkWebp2x, gridDontDarkWebpLarge],
  },
}

export default function CTABannerIllustration({example, alt}: {example: keyof typeof illustrations; alt: string}) {
  const {colorMode} = useTheme()
  const [jpeg, webp, webp2x, webpLarge] = illustrations[example][colorMode === 'dark' ? 'dark' : 'light']

  return (
    <picture>
      <source
        type="image/webp"
        srcSet={[webp, webp2x, webpLarge].map(image => `${image.src} ${image.width}w`).join(', ')}
        sizes={`auto, min(100vw, ${webpLarge.width / 2}px)`}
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
