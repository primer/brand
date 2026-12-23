import type {StaticImageData} from 'next/image'

import splitHeroDesktopJpeg from './images/small-spacing.jpeg'
import splitHeroDesktopWebp from './images/small-spacing.webp'
import splitHeroDesktopWebp2x from './images/small-spacing-2x.webp'
import splitHeroTabletJpeg from './images/small-spacing-split-hero-tablet.jpeg'
import splitHeroTabletWebp from './images/small-spacing-split-hero-tablet.webp'
import splitHeroTabletWebp2x from './images/small-spacing-split-hero-tablet-2x.webp'
import splitHeroMobileJpeg from './images/small-spacing-split-hero-mobile.jpeg'
import splitHeroMobileWebp from './images/small-spacing-split-hero-mobile.webp'
import splitHeroMobileWebp2x from './images/small-spacing-split-hero-mobile-2x.webp'
import centeredHeroDesktopJpeg from './images/small-spacing-centered.jpeg'
import centeredHeroDesktopWebp from './images/small-spacing-centered.webp'
import centeredHeroDesktopWebp2x from './images/small-spacing-centered-2x.webp'
import centeredHeroTabletJpeg from './images/small-spacing-centered-tablet.jpeg'
import centeredHeroTabletWebp from './images/small-spacing-centered-tablet.webp'
import centeredHeroTabletWebp2x from './images/small-spacing-centered-tablet-2x.webp'
import centeredHeroMobileJpeg from './images/small-spacing-centered-mobile.jpeg'
import centeredHeroMobileWebp from './images/small-spacing-centered-mobile.webp'
import centeredHeroMobileWebp2x from './images/small-spacing-centered-mobile-2x.webp'
import riversDesktopJpeg from './images/small-spacing-stacked-rivers.jpeg'
import riversDesktopWebp from './images/small-spacing-stacked-rivers.webp'
import riversDesktopWebp2x from './images/small-spacing-stacked-rivers-2x.webp'
import riversTabletJpeg from './images/small-spacing-stacked-rivers-tablet.jpeg'
import riversTabletWebp from './images/small-spacing-stacked-rivers-tablet.webp'
import riversTabletWebp2x from './images/small-spacing-stacked-rivers-tablet-2x.webp'
import riversMobileJpeg from './images/small-spacing-stacked-rivers-mobile.jpeg'
import riversMobileWebp from './images/small-spacing-stacked-rivers-mobile.webp'
import riversMobileWebp2x from './images/small-spacing-stacked-rivers-mobile-2x.webp'
import testimonialDesktopJpeg from './images/small-spacing-testimonial.jpeg'
import testimonialDesktopWebp from './images/small-spacing-testimonial.webp'
import testimonialDesktopWebp2x from './images/small-spacing-testimonial-2x.webp'
import testimonialTabletJpeg from './images/small-spacing-testimonial-tablet.jpeg'
import testimonialTabletWebp from './images/small-spacing-testimonial-tablet.webp'
import testimonialTabletWebp2x from './images/small-spacing-testimonial-tablet-2x.webp'
import testimonialMobileJpeg from './images/small-spacing-testimonial-mobile.jpeg'
import testimonialMobileWebp from './images/small-spacing-testimonial-mobile.webp'
import testimonialMobileWebp2x from './images/small-spacing-testimonial-mobile-2x.webp'

import riverIntroDesktopJpeg from './images/medium-spacing-river-intro.jpeg'
import riverIntroDesktopWebp from './images/medium-spacing-river-intro.webp'
import riverIntroDesktopWebp2x from './images/medium-spacing-river-intro-2x.webp'
import riverIntroTabletJpeg from './images/medium-spacing-river-intro-tablet.jpeg'
import riverIntroTabletWebp from './images/medium-spacing-river-intro-tablet.webp'
import riverIntroTabletWebp2x from './images/medium-spacing-river-intro-tablet-2x.webp'
import riverIntroMobileJpeg from './images/medium-spacing-river-intro-mobile.jpeg'
import riverIntroMobileWebp from './images/medium-spacing-river-intro-mobile.webp'
import riverIntroMobileWebp2x from './images/medium-spacing-river-intro-mobile-2x.webp'
import sectionsDesktopJpeg from './images/medium-spacing-sections.jpeg'
import sectionsDesktopWebp from './images/medium-spacing-sections.webp'
import sectionsDesktopWebp2x from './images/medium-spacing-sections-2x.webp'
import sectionsTabletJpeg from './images/medium-spacing-sections-tablet.jpeg'
import sectionsTabletWebp from './images/medium-spacing-sections-tablet.webp'
import sectionsTabletWebp2x from './images/medium-spacing-sections-tablet-2x.webp'
import sectionsMobileJpeg from './images/medium-spacing-sections-mobile.jpeg'
import sectionsMobileWebp from './images/medium-spacing-sections-mobile.webp'
import sectionsMobileWebp2x from './images/medium-spacing-sections-mobile-2x.webp'
import closingCtaDesktopJpeg from './images/medium-spacing-closing-cta.jpeg'
import closingCtaDesktopWebp from './images/medium-spacing-closing-cta.webp'
import closingCtaDesktopWebp2x from './images/medium-spacing-closing-cta-2x.webp'
import closingCtaTabletJpeg from './images/medium-spacing-closing-cta-tablet.jpeg'
import closingCtaTabletWebp from './images/medium-spacing-closing-cta-tablet.webp'
import closingCtaTabletWebp2x from './images/medium-spacing-closing-cta-tablet-2x.webp'
import closingCtaMobileJpeg from './images/medium-spacing-closing-cta-mobile.jpeg'
import closingCtaMobileWebp from './images/medium-spacing-closing-cta-mobile.webp'
import closingCtaMobileWebp2x from './images/medium-spacing-closing-cta-mobile-2x.webp'

import homepageDesktopJpeg from './images/large-spacing-homepage.jpeg'
import homepageDesktopWebp from './images/large-spacing-homepage.webp'
import homepageDesktopWebp2x from './images/large-spacing-homepage-2x.webp'
import homepageTabletJpeg from './images/large-spacing-homepage-tablet.jpeg'
import homepageTabletWebp from './images/large-spacing-homepage-tablet.webp'
import homepageTabletWebp2x from './images/large-spacing-homepage-tablet-2x.webp'
import homepageMobileJpeg from './images/large-spacing-homepage-mobile.jpeg'
import homepageMobileWebp from './images/large-spacing-homepage-mobile.webp'
import homepageMobileWebp2x from './images/large-spacing-homepage-mobile-2x.webp'
import riverAlignmentJpeg from './images/large-spacing-river.jpeg'
import riverAlignmentWebp from './images/large-spacing-river.webp'
import riverAlignmentWebp2x from './images/large-spacing-river-2x.webp'

const viewports = ['Desktop', 'Tablet', 'Mobile'] as const

type Illustration = {
  jpeg: StaticImageData
  webp: StaticImageData
  webp2x: StaticImageData
  alt: string
}

type Example = {
  label: string
  illustrations: {Desktop: Illustration; Tablet?: Illustration; Mobile?: Illustration}
}

const examples = {
  splitHero: {
    label: 'Split hero',
    illustrations: {
      Desktop: {
        jpeg: splitHeroDesktopJpeg,
        webp: splitHeroDesktopWebp,
        webp2x: splitHeroDesktopWebp2x,
        alt: 'The split hero shows 60px of inner padding around the headline and actions.',
      },
      Tablet: {
        jpeg: splitHeroTabletJpeg,
        webp: splitHeroTabletWebp,
        webp2x: splitHeroTabletWebp2x,
        alt: 'The left-aligned hero shows 40px of inner padding above and below the copy and actions.',
      },
      Mobile: {
        jpeg: splitHeroMobileJpeg,
        webp: splitHeroMobileWebp,
        webp2x: splitHeroMobileWebp2x,
        alt: 'The left-aligned hero stacks its content above the visual, with 32px above and below the copy and actions.',
      },
    },
  },
  centeredHero: {
    label: 'Centered hero',
    illustrations: {
      Desktop: {
        jpeg: centeredHeroDesktopJpeg,
        webp: centeredHeroDesktopWebp,
        webp2x: centeredHeroDesktopWebp2x,
        alt: 'The centered hero shows 60px of inner padding above, below, and on either side of its content.',
      },
      Tablet: {
        jpeg: centeredHeroTabletJpeg,
        webp: centeredHeroTabletWebp,
        webp2x: centeredHeroTabletWebp2x,
        alt: 'The centered hero shows 40px of inner padding above and below the copy and actions.',
      },
      Mobile: {
        jpeg: centeredHeroMobileJpeg,
        webp: centeredHeroMobileWebp,
        webp2x: centeredHeroMobileWebp2x,
        alt: 'The centered hero stacks its buttons, with 32px above and below the copy and actions.',
      },
    },
  },
  rivers: {
    label: 'Stacked full-bleed rivers',
    illustrations: {
      Desktop: {
        jpeg: riversDesktopJpeg,
        webp: riversDesktopWebp,
        webp2x: riversDesktopWebp2x,
        alt: 'Three side-by-side media and copy modules stack vertically with 60px between each pair.',
      },
      Tablet: {
        jpeg: riversTabletJpeg,
        webp: riversTabletWebp,
        webp2x: riversTabletWebp2x,
        alt: 'Each river places its visual above its copy. A 48px gap separates the two modules.',
      },
      Mobile: {
        jpeg: riversMobileJpeg,
        webp: riversMobileWebp,
        webp2x: riversMobileWebp2x,
        alt: 'Two narrow river modules stack in one column with a 40px gap between them.',
      },
    },
  },
  testimonial: {
    label: 'Testimonial',
    illustrations: {
      Desktop: {
        jpeg: testimonialDesktopJpeg,
        webp: testimonialDesktopWebp,
        webp2x: testimonialDesktopWebp2x,
        alt: 'Two columns below a visual, with 60px inner padding marked around the copy and testimonial.',
      },
      Tablet: {
        jpeg: testimonialTabletJpeg,
        webp: testimonialTabletWebp,
        webp2x: testimonialTabletWebp2x,
        alt: 'The copy and testimonial stack below a visual, with 40px inner padding marked in both blocks.',
      },
      Mobile: {
        jpeg: testimonialMobileJpeg,
        webp: testimonialMobileWebp,
        webp2x: testimonialMobileWebp2x,
        alt: 'The copy and testimonial stack in a narrow column below a visual, each with 32px inner padding.',
      },
    },
  },
  riverIntro: {
    label: 'Section intro and rivers',
    illustrations: {
      Desktop: {
        jpeg: riverIntroDesktopJpeg,
        webp: riverIntroDesktopWebp,
        webp2x: riverIntroDesktopWebp2x,
        alt: 'A centered section intro with 88px of space above it and 80px between the intro and the first river below.',
      },
      Tablet: {
        jpeg: riverIntroTabletJpeg,
        webp: riverIntroTabletWebp,
        webp2x: riverIntroTabletWebp2x,
        alt: 'A section intro with 64px of space above it and 60px between the intro and the first stacked river.',
      },
      Mobile: {
        jpeg: riverIntroMobileJpeg,
        webp: riverIntroMobileWebp,
        webp2x: riverIntroMobileWebp2x,
        alt: 'A section intro with 60px of space above it and 48px before the first river in the single-column layout.',
      },
    },
  },
  sections: {
    label: 'CTA and cards',
    illustrations: {
      Desktop: {
        jpeg: sectionsDesktopJpeg,
        webp: sectionsDesktopWebp,
        webp2x: sectionsDesktopWebp2x,
        alt: 'A CTA Banner with 80px of inner padding above and below its content, an 88px separator after the Brand Divider, and 80px between the next intro and its cards.',
      },
      Tablet: {
        jpeg: sectionsTabletJpeg,
        webp: sectionsTabletWebp,
        webp2x: sectionsTabletWebp2x,
        alt: 'A CTA and Brand Divider followed by 64px before the next section intro and 60px between that intro and its stacked cards.',
      },
      Mobile: {
        jpeg: sectionsMobileJpeg,
        webp: sectionsMobileWebp,
        webp2x: sectionsMobileWebp2x,
        alt: 'A CTA and Brand Divider followed by 60px before the next section intro and 48px between that intro and its stacked cards.',
      },
    },
  },
  closingCta: {
    label: 'Closing CTA',
    illustrations: {
      Desktop: {
        jpeg: closingCtaDesktopJpeg,
        webp: closingCtaDesktopWebp,
        webp2x: closingCtaDesktopWebp2x,
        alt: 'The homepage shows 88px after the customer cards and 88px below the closing sign-up CTA.',
      },
      Tablet: {
        jpeg: closingCtaTabletJpeg,
        webp: closingCtaTabletWebp,
        webp2x: closingCtaTabletWebp2x,
        alt: 'Stacked customer stories are followed by 64px before the Brand Divider, with another 64px below the closing sign-up CTA.',
      },
      Mobile: {
        jpeg: closingCtaMobileJpeg,
        webp: closingCtaMobileWebp,
        webp2x: closingCtaMobileWebp2x,
        alt: 'Single-column customer stories are followed by 60px before the Brand Divider, with another 60px below the closing sign-up CTA.',
      },
    },
  },
  homepage: {
    label: 'Homepage section separation',
    illustrations: {
      Desktop: {
        jpeg: homepageDesktopJpeg,
        webp: homepageDesktopWebp,
        webp2x: homepageDesktopWebp2x,
        alt: 'The homepage shows 112px between the activity cards and the Copilot desktop section.',
      },
      Tablet: {
        jpeg: homepageTabletJpeg,
        webp: homepageTabletWebp,
        webp2x: homepageTabletWebp2x,
        alt: 'The homepage shows 96px between the activity cards and the Copilot desktop section.',
      },
      Mobile: {
        jpeg: homepageMobileJpeg,
        webp: homepageMobileWebp,
        webp2x: homepageMobileWebp2x,
        alt: 'The homepage shows 80px between the activity cards and the Copilot desktop section.',
      },
    },
  },
  riverAlignment: {
    label: 'River grid alignment',
    illustrations: {
      Desktop: {
        jpeg: riverAlignmentJpeg,
        webp: riverAlignmentWebp,
        webp2x: riverAlignmentWebp2x,
        alt: 'A river with 112px of horizontal space from the edge of the media column to the text.',
      },
    },
  },
} satisfies Record<string, Example>

export default function SpacingExamples({example}: {example: keyof typeof examples}) {
  const {label, illustrations}: Example = examples[example]

  return (
    <>
      {viewports.map(viewport => {
        const illustration = illustrations[viewport]
        if (!illustration) return null

        const {jpeg, webp, webp2x, alt} = illustration

        return (
          <figure key={viewport} style={{marginInline: 0}}>
            <figcaption style={{marginBlockEnd: 'var(--base-size-8)'}}>
              {label} ({viewport.toLowerCase()})
            </figcaption>
            <picture>
              <source
                type="image/webp"
                srcSet={`${webp.src} ${webp.width}w, ${webp2x.src} ${webp2x.width}w`}
                sizes="auto, 100vw"
              />
              <img src={jpeg.src} alt={alt} width={jpeg.width} height={jpeg.height} loading="lazy" />
            </picture>
          </figure>
        )
      })}
    </>
  )
}
