import connectHeroDoJpeg from './images/gridline-connect-hero-do.jpeg'
import connectHeroDoWebp from './images/gridline-connect-hero-do.webp'
import connectHeroDoWebp2x from './images/gridline-connect-hero-do-2x.webp'
import connectHeroDontJpeg from './images/gridline-connect-hero-dont.jpeg'
import connectHeroDontWebp from './images/gridline-connect-hero-dont.webp'
import connectHeroDontWebp2x from './images/gridline-connect-hero-dont-2x.webp'
import duplicateCardsDoJpeg from './images/gridline-duplicate-cards-do.jpeg'
import duplicateCardsDoWebp from './images/gridline-duplicate-cards-do.webp'
import duplicateCardsDoWebp2x from './images/gridline-duplicate-cards-do-2x.webp'
import duplicateCardsDontJpeg from './images/gridline-duplicate-cards-dont.jpeg'
import duplicateCardsDontWebp from './images/gridline-duplicate-cards-dont.webp'
import duplicateCardsDontWebp2x from './images/gridline-duplicate-cards-dont-2x.webp'
import duplicateSpacerDoJpeg from './images/gridline-duplicate-spacer-do.jpeg'
import duplicateSpacerDoWebp from './images/gridline-duplicate-spacer-do.webp'
import duplicateSpacerDoWebp2x from './images/gridline-duplicate-spacer-do-2x.webp'
import duplicateSpacerDontJpeg from './images/gridline-duplicate-spacer-dont.jpeg'
import duplicateSpacerDontWebp from './images/gridline-duplicate-spacer-dont.webp'
import duplicateSpacerDontWebp2x from './images/gridline-duplicate-spacer-dont-2x.webp'
import extendCardsDoJpeg from './images/gridline-extend-cards-do.jpeg'
import extendCardsDoWebp from './images/gridline-extend-cards-do.webp'
import extendCardsDoWebp2x from './images/gridline-extend-cards-do-2x.webp'
import extendCardsDontJpeg from './images/gridline-extend-cards-dont.jpeg'
import extendCardsDontWebp from './images/gridline-extend-cards-dont.webp'
import extendCardsDontWebp2x from './images/gridline-extend-cards-dont-2x.webp'
import extendFaqDoJpeg from './images/gridline-extend-faq-do.jpeg'
import extendFaqDoWebp from './images/gridline-extend-faq-do.webp'
import extendFaqDoWebp2x from './images/gridline-extend-faq-do-2x.webp'
import extendFaqDontJpeg from './images/gridline-extend-faq-dont.jpeg'
import extendFaqDontWebp from './images/gridline-extend-faq-dont.webp'
import extendFaqDontWebp2x from './images/gridline-extend-faq-dont-2x.webp'

const examples = {
  extendFaqDont: {
    jpeg: extendFaqDontJpeg,
    webp: extendFaqDontWebp,
    webp2x: extendFaqDontWebp2x,
    alt: 'An FAQ section with a horizontal gridline that stops short of the page grid edges.',
  },
  extendFaqDo: {
    jpeg: extendFaqDoJpeg,
    webp: extendFaqDoWebp,
    webp2x: extendFaqDoWebp2x,
    alt: 'An FAQ section with horizontal gridlines spanning the page grid while the questions remain inset.',
  },
  extendCardsDont: {
    jpeg: extendCardsDontJpeg,
    webp: extendCardsDontWebp,
    webp2x: extendCardsDontWebp2x,
    alt: 'A row of cards with top and bottom gridlines that stop at the inset card container.',
  },
  extendCardsDo: {
    jpeg: extendCardsDoJpeg,
    webp: extendCardsDoWebp,
    webp2x: extendCardsDoWebp2x,
    alt: 'A row of inset cards with horizontal gridlines that extend past the cards to both edges of the page grid.',
  },
  connectHeroDont: {
    jpeg: connectHeroDontJpeg,
    webp: connectHeroDontWebp,
    webp2x: connectHeroDontWebp2x,
    alt: 'A blank strip separates the hero copy from its media block, breaking the grid at their join.',
  },
  connectHeroDo: {
    jpeg: connectHeroDoJpeg,
    webp: connectHeroDoWebp,
    webp2x: connectHeroDoWebp2x,
    alt: 'The hero copy and media blocks meet at a shared horizontal gridline with no blank strip between them.',
  },
  duplicateSpacerDo: {
    jpeg: duplicateSpacerDoJpeg,
    webp: duplicateSpacerDoWebp,
    webp2x: duplicateSpacerDoWebp2x,
    alt: 'A river and a standalone CTA Banner with a spacer between their horizontal borders.',
  },
  duplicateSpacerDont: {
    jpeg: duplicateSpacerDontJpeg,
    webp: duplicateSpacerDontWebp,
    webp2x: duplicateSpacerDontWebp2x,
    alt: 'The bottom border of a river meets the top border of a standalone CTA Banner without a spacer.',
  },
  duplicateCardsDo: {
    jpeg: duplicateCardsDoJpeg,
    webp: duplicateCardsDoWebp,
    webp2x: duplicateCardsDoWebp2x,
    alt: 'A hero and a row of cards meet at one thin horizontal border.',
  },
  duplicateCardsDont: {
    jpeg: duplicateCardsDontJpeg,
    webp: duplicateCardsDontWebp,
    webp2x: duplicateCardsDontWebp2x,
    alt: 'A hero and a row of cards touch with both horizontal borders visible at the shared edge.',
  },
}

export default function GridlineExample({example}: {example: keyof typeof examples}) {
  const {jpeg, webp, webp2x, alt} = examples[example]

  return (
    <picture>
      <source
        type="image/webp"
        srcSet={`${webp.src} ${webp.width}w, ${webp2x.src} ${webp2x.width}w`}
        sizes="auto, 100vw"
      />
      <img src={jpeg.src} alt={alt} width={jpeg.width} height={jpeg.height} loading="lazy" />
    </picture>
  )
}
