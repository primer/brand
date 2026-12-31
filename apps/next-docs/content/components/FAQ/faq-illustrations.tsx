import singleColumnJpeg from './images/faq-single-column.jpeg'
import singleColumnWebp from './images/faq-single-column.webp'
import singleColumnWebp2x from './images/faq-single-column-2x.webp'
import singleColumnWebpLarge from './images/faq-single-column-large.webp'
import twoColumnsJpeg from './images/faq-two-column.jpeg'
import twoColumnsWebp from './images/faq-two-column.webp'
import twoColumnsWebp2x from './images/faq-two-column-2x.webp'
import twoColumnsWebpLarge from './images/faq-two-column-large.webp'
import conciseQuestionsJpeg from './images/faq-concise-questions.jpeg'
import conciseQuestionsWebp from './images/faq-concise-questions.webp'
import conciseQuestionsWebp2x from './images/faq-concise-questions-2x.webp'
import conciseQuestionsWebpLarge from './images/faq-concise-questions-large.webp'
import longQuestionsJpeg from './images/faq-long-questions.jpeg'
import longQuestionsWebp from './images/faq-long-questions.webp'
import longQuestionsWebp2x from './images/faq-long-questions-2x.webp'
import longQuestionsWebpLarge from './images/faq-long-questions-large.webp'
import shortListJpeg from './images/faq-short-list.jpeg'
import shortListWebp from './images/faq-short-list.webp'
import shortListWebp2x from './images/faq-short-list-2x.webp'
import shortListWebpLarge from './images/faq-short-list-large.webp'
import longListJpeg from './images/faq-long-list.jpeg'
import longListWebp from './images/faq-long-list.webp'
import longListWebp2x from './images/faq-long-list-2x.webp'
import longListWebpLarge from './images/faq-long-list-large.webp'
import textAnswerJpeg from './images/faq-text-answer.jpeg'
import textAnswerWebp from './images/faq-text-answer.webp'
import textAnswerWebp2x from './images/faq-text-answer-2x.webp'
import textAnswerWebpLarge from './images/faq-text-answer-large.webp'
import embeddedContentJpeg from './images/faq-embedded-content.jpeg'
import embeddedContentWebp from './images/faq-embedded-content.webp'
import embeddedContentWebp2x from './images/faq-embedded-content-2x.webp'
import embeddedContentWebpLarge from './images/faq-embedded-content-large.webp'

const illustrations = {
  singleColumn: [singleColumnJpeg, singleColumnWebp, singleColumnWebp2x, singleColumnWebpLarge],
  twoColumns: [twoColumnsJpeg, twoColumnsWebp, twoColumnsWebp2x, twoColumnsWebpLarge],
  conciseQuestions: [conciseQuestionsJpeg, conciseQuestionsWebp, conciseQuestionsWebp2x, conciseQuestionsWebpLarge],
  longQuestions: [longQuestionsJpeg, longQuestionsWebp, longQuestionsWebp2x, longQuestionsWebpLarge],
  shortList: [shortListJpeg, shortListWebp, shortListWebp2x, shortListWebpLarge],
  longList: [longListJpeg, longListWebp, longListWebp2x, longListWebpLarge],
  textAnswer: [textAnswerJpeg, textAnswerWebp, textAnswerWebp2x, textAnswerWebpLarge],
  embeddedContent: [embeddedContentJpeg, embeddedContentWebp, embeddedContentWebp2x, embeddedContentWebpLarge],
}

export default function FAQIllustration({example, alt}: {example: keyof typeof illustrations; alt: string}) {
  const [jpeg, webp, webp2x, webpLarge] = illustrations[example]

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
