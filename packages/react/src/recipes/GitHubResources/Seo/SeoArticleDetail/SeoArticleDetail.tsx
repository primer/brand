import React, {useEffect, useMemo, useRef, useState} from 'react'
import {useTranslation} from 'react-i18next'
import {ChevronRightIcon} from '@primer/octicons-react'
import {clsx} from 'clsx'

import {Box, Button, Card, CTABanner, FAQ, GridlineGroup, Hero, Prose, Stack, Text, Token} from '../../../..'
import {RelatedResources} from '../../shared/RelatedResources/RelatedResources'
import {ResourceBackLink} from '../../shared/ResourceBackLink/ResourceBackLink'
import {ResourceTagsAndShare} from '../../shared/ResourceTagsAndShare/ResourceTagsAndShare'
import {useStickySidebar} from '../../shared/useStickySidebar'
import articleFigure from '../../fixtures/article-figure.png'
import heroWallpaper from '../../fixtures/hero-wallpaper.png'
import relatedPrompt from '../../fixtures/related-1.png'
import relatedLearning from '../../fixtures/related-2.png'
import relatedSast from '../../fixtures/related-3.png'
import {TableOfContents} from './TableOfContents'
import styles from './SeoArticleDetail.module.css'

export type SeoArticleDetailProps = {
  /** Shows the article artwork beside the title. Otherwise the title and date are centered with no artwork. */
  hasHero?: boolean
  /** Opens the table of contents drop-down that narrow screens collapse behind a toggle. */
  initiallyOpenToc?: boolean
}

/**
 * Detail page for an SEO article. It has a hero, the article with a table of contents and a featured link,
 * a call to action, related articles and frequently asked questions. Adapt the copy and artwork for the article.
 */
export function SeoArticleDetail({hasHero = true, initiallyOpenToc = false}: SeoArticleDetailProps) {
  const {t} = useTranslation([
    'GitHubResourcesArticleDetail',
    'GitHubResourcesSeoTopics',
    'GitHubResources',
    'Prose',
    'FAQ',
  ])
  const heroRef = useRef<HTMLElement>(null)
  const proseRef = useRef<HTMLDivElement>(null)
  const {ref: sidebarRef, fitsViewport: sidebarFitsViewport} = useStickySidebar<HTMLDivElement>()
  const [isPastHero, setIsPastHero] = useState(false)
  const [isTocOpen, setIsTocOpen] = useState(initiallyOpenToc)

  const articleUrl = 'https://github.com/resources/articles/devops'
  const relatedArticles = [
    {
      namespace: 'GitHubResourcesArticleDetail',
      key: 'prompt',
      topics: ['ai', 'softwareDevelopment'],
      href: 'https://github.com/resources/articles/what-is-prompt-engineering',
      image: relatedPrompt,
    },
    {
      namespace: 'GitHubResourcesSeoTopics',
      key: 'learning',
      topics: ['ai'],
      href: 'https://github.com/resources/articles/ai/unsupervised-learning',
      image: relatedLearning,
    },
    {
      namespace: 'GitHubResourcesSeoTopics',
      key: 'sast',
      topics: ['security'],
      href: 'https://github.com/resources/articles/what-is-sast',
      image: relatedSast,
    },
  ] as const
  const tocItems = [
    {id: 'methodology', label: t('Prose:devops_methodology_heading')},
    {id: 'framework', label: t('Prose:devops_framework_heading')},
    {id: 'goal', label: t('Prose:devops_goal_heading')},
    {id: 'further-reading', label: t('tocFurtherReading')},
  ]
  // Narrow screens only pin the table of contents once the reader has scrolled past the article header.
  useEffect(() => {
    const hero = heroRef.current
    if (!hero || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(([entry]) => {
      setIsPastHero(!entry.isIntersecting && entry.boundingClientRect.bottom <= 0)
    })
    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  // eslint-disable-next-line github/unescaped-html-literal -- Static markup; the label comes from the translation files.
  const devopsLink = `<a href="${articleUrl}">${t('Prose:devops_link')}</a>`
  // eslint-disable-next-line github/unescaped-html-literal -- Static markup; the label comes from the translation files.
  const toolsLink = `<a href="https://github.com/resources/articles/devops-tools-comparison">${t(
    'Prose:devops_tools_link',
  )}</a>`

  const figure = `
    <figure>
      <img src="${articleFigure}" alt="${t('articleImageAlt')}" width="660" height="431" />
      <figcaption>${t('Prose:devops_image_caption')}</figcaption>
    </figure>`

  const articleHtml = `
    <p>${t('Prose:devops_intro', {devopsLink})}</p>
    <p>${t('Prose:devops_tools', {toolsLink})}</p>
    <hr />
    <h2 id="${tocItems[0].id}" tabindex="-1">${tocItems[0].label}</h2>
    <p>${t('Prose:devops_methodology_1')}</p>
    <p>${t('Prose:devops_methodology_2')}</p>
    <p>${t('Prose:devops_methodology_3')}</p>
    <p>${t('Prose:devops_permissions', {permission: ` <code>${t('Prose:devops_permission_name')}</code>`})}</p>
    ${figure}
    <h3 id="${tocItems[1].id}" tabindex="-1">${tocItems[1].label}</h3>
    <p>${t('Prose:devops_framework_1')}</p>
    <p>${t('Prose:devops_framework_2')}</p>
    <p>${t('Prose:devops_framework_3')}</p>
    <ul>
      <li><strong>${t('Prose:devops_improvement_label')}</strong> ${t('Prose:devops_improvement_text')}</li>
      <li><strong>${t('Prose:devops_ownership_label')}</strong> ${t('Prose:devops_ownership_text')}</li>
      <li><strong>${t('Prose:devops_automation_label')}</strong> ${t('Prose:devops_automation_text')}</li>
    </ul>
    <pre><code>const myVariable = [1, 2, 3];
if (Array.isArray(myVariable)) {
  console.log('It is an array!');
} else {
  console.log('It is not an array.');
}</code></pre>
    <h3>${t('Prose:devops_agile_heading')}</h3>
    <p>${t('Prose:devops_agile_1')}</p>
    <p>${t('Prose:devops_agile_2')}</p>
    <blockquote>
      <p>${t('Prose:devops_quote_mckesson')}</p>
      <figcaption>${t('Prose:devops_quote_mckesson_attribution')}</figcaption>
    </blockquote>
    <p>${t('Prose:devops_agile_3')}</p>
    <p>${t('Prose:devops_agile_4')}</p>
    <p>${t('Prose:devops_agile_5')}</p>
    <p>${t('Prose:devops_agile_6')}</p>
    <ul>
      <li><strong>${t('Prose:devops_fail_fast_label')}</strong> ${t('Prose:devops_fail_fast_text')}</li>
      <li><strong>${t('Prose:devops_team_centric_label')}</strong> ${t('Prose:devops_team_centric_text')}</li>
      <li><strong>${t('Prose:devops_systems_label')}</strong> ${t('Prose:devops_systems_text')}</li>
      <li><strong>${t('Prose:devops_product_centric_label')}</strong> ${t('Prose:devops_product_centric_text')}</li>
    </ul>
    <h2 id="${tocItems[2].id}" tabindex="-1">${tocItems[2].label}</h2>
    <p>${t('Prose:devops_goal_1')}</p>
    <p>${t('Prose:devops_goal_2')}</p>
    <p>${t('Prose:devops_goal_3')}</p>
    <p>${t('Prose:devops_goal_4')}</p>
    ${figure}
    <h3>${t('Prose:devops_adopt_heading')}</h3>
    <p>${t('Prose:devops_adopt_1')}</p>
    <p>${t('Prose:devops_adopt_2')}</p>
    <ul>
      <li><strong>${t('Prose:devops_culture_label')}</strong> ${t('Prose:devops_culture_text')}</li>
      <li><strong>${t('Prose:devops_incremental_label')}</strong> ${t('Prose:devops_incremental_text')}</li>
      <li><strong>${t('Prose:devops_tools_label')}</strong> ${t('Prose:devops_tools_text')}</li>
      <li><strong>${t('Prose:devops_automate_label')}</strong> ${t('Prose:devops_automate_text')}</li>
    </ul>
    <blockquote>
      <p>${t('Prose:devops_quote_blue_yonder')}</p>
      <figcaption>${t('Prose:devops_quote_blue_yonder_attribution')}</figcaption>
    </blockquote>
    <h3>${t('Prose:devops_devsecops_heading')}</h3>
    <p>${t('Prose:devops_devsecops_1')}</p>
    <table>
      <thead>
        <tr>
          <th scope="col">${t('Prose:devops_table_country')}</th>
          <th scope="col">${t('Prose:devops_table_developers')}</th>
          <th scope="col">${t('Prose:devops_table_growth')}</th>
        </tr>
      </thead>
      <tbody>
        ${(
          [
            ['singapore', '1M', '39%'],
            ['india', '13.2M', '36%'],
            ['hong_kong', '1.6M', '35%'],
            ['vietnam', '1.5M', '34%'],
            ['indonesia', '2.9M', '31%'],
            ['japan', '2.8M', '31%'],
            ['philippines', '1.3M', '25%'],
          ] as const
        )
          .map(
            ([country, amount, growth]) => `
        <tr>
          <td>${t(`Prose:devops_country_${country}`)}</td>
          <td>${t('Prose:devops_developer_count', {amount})}</td>
          <td>${growth}</td>
        </tr>`,
          )
          .join('')}
      </tbody>
    </table>
    <p>${t('Prose:devops_devsecops_2')}</p>
    <h2 id="${tocItems[3].id}" tabindex="-1">${tocItems[3].label}</h2>
    <ul>
      <li><a href="https://github.com/resources/articles/devops">${t('furtherReadingWhatIsDevops')}</a></li>
      <li><a href="https://github.com/resources/articles/devops-tools-comparison">${t('furtherReadingTools')}</a></li>
    </ul>`
  // Keep the fragment target mounted when the contents menu opens or closes.
  const articleProse = useMemo(
    () => <Prose ref={proseRef} variant="editorial" enableFullWidth html={articleHtml} className={styles.prose} />,
    [articleHtml],
  )

  return (
    <Box className={styles.page} backgroundColor="default">
      <ResourceBackLink
        href="iframe.html?id=recipes-github-resources-seo-category-index--light&viewMode=story"
        navigationLabel={t('GitHubResources:navigation')}
      >
        {t('GitHubResourcesSeoTopics:heading')}
      </ResourceBackLink>

      <main>
        <Hero
          ref={heroRef}
          variant="gridline"
          align={hasHero ? 'start' : 'center'}
          className={clsx(styles.hero, hasHero ? styles.imageHero : styles.centeredHero)}
          enableAnimation
        >
          <Hero.Heading size="2" textWrap="wrap" className={styles.heroHeading}>
            {t('title')}
          </Hero.Heading>
          <Text as="p" size="200" variant="muted" className={styles.date}>
            <time dateTime="2026-02-10">{t('date')}</time>
          </Text>
          {hasHero && (
            <Hero.Image
              src={heroWallpaper}
              alt=""
              position="inline-end"
              padding="none"
              className={styles.heroImage}
              // Opts the artwork out of the Hero's slide-in; the text still animates.
              animate={undefined}
            />
          )}
        </Hero>

        <Box borderBlockEndWidth="thin" borderColor="muted" borderStyle="solid">
          <div className={clsx(styles.container, styles.content)}>
            <div className={styles.sidebar}>
              <div
                ref={sidebarRef}
                className={clsx(styles.sidebarContent, sidebarFitsViewport && styles.stickySidebar)}
              >
                <TableOfContents
                  heading={t('tocHeading')}
                  items={tocItems}
                  articleRef={proseRef}
                  isOpen={isTocOpen}
                  isBarVisible={isPastHero}
                  onOpenChange={setIsTocOpen}
                  className={styles.toc}
                />
                <div className={styles.featured}>
                  <Text as="p" size="100" font="monospace" variant="muted" className={styles.featuredLabel}>
                    {t('featuredLabel')}
                  </Text>
                  <Stack direction="vertical" gap={4} padding="none">
                    <Text as="p" size="300" weight="medium">
                      {t('featuredTitle')}
                    </Text>
                    <Text as="p" size="100" variant="muted">
                      {t('featuredDescription')}
                    </Text>
                  </Stack>
                  <Button
                    as="a"
                    href="https://github.com/features/copilot"
                    variant="secondary"
                    size="small"
                    trailingVisual={<ChevronRightIcon />}
                  >
                    {t('featuredAction')}
                  </Button>
                </div>
              </div>
            </div>
            <div className={styles.body}>
              <Stack
                direction="vertical"
                gap={28}
                padding="none"
                className={clsx(styles.article, !hasHero && styles.centeredArticle)}
              >
                <Text as="p" size="600" className={styles.lead}>
                  {t('Prose:devops_lead')}
                </Text>
                {articleProse}
              </Stack>
            </div>
            <ResourceTagsAndShare
              tags={['ai', 'devops'].map(topic => t(`GitHubResources:${topic}`))}
              url={articleUrl}
              className={styles.footer}
            />
          </div>
        </Box>

        <Box className={styles.cta}>
          <CTABanner align="center" hasGridLines backgroundColor="subtle" className={styles.ctaBanner}>
            <CTABanner.Heading textWrap="wrap">{t('ctaHeading')}</CTABanner.Heading>
            <CTABanner.Description className={styles.ctaDescription}>{t('ctaDescription')}</CTABanner.Description>
            <CTABanner.ButtonGroup>
              <Button as="a" href="https://github.com/enterprise/contact" variant="primary">
                {t('ctaAction')}
              </Button>
            </CTABanner.ButtonGroup>
          </CTABanner>
        </Box>

        <RelatedResources heading={t('exploreResources')}>
          {relatedArticles.map(article => (
            <GridlineGroup.Item key={article.key} span={{xsmall: 12, large: 4}}>
              <Card
                href={article.href}
                fullWidth
                variant="minimal"
                ctaText={t('GitHubResources:readMore')}
                className={styles.card}
              >
                <Card.Image src={article.image} alt="" aspectRatio="custom" />
                <Card.Tokens>
                  {article.topics.map(topic => (
                    <Token key={topic}>{t(`GitHubResources:${topic}`)}</Token>
                  ))}
                </Card.Tokens>
                <Card.Heading as="h3">{t(`${article.namespace}:${article.key}Heading`)}</Card.Heading>
                <Card.Description>{t(`${article.namespace}:${article.key}Description`)}</Card.Description>
              </Card>
            </GridlineGroup.Item>
          ))}
        </RelatedResources>

        <FAQ variant="gridline" className={styles.faq}>
          <FAQ.Heading as="h2" className={styles.faqHeading}>
            {t('FAQ:heading')}
          </FAQ.Heading>
          <>
            {(['Copy', 'Hosting', 'BusinessData', 'Training'] as const).map(faq => (
              <FAQ.Item key={faq} name="article-faq">
                <FAQ.Question as="h3">{t(`faq${faq}Question`)}</FAQ.Question>
                <FAQ.Answer>
                  <p>{t(`faq${faq}Answer`)}</p>
                </FAQ.Answer>
              </FAQ.Item>
            ))}
          </>
        </FAQ>
      </main>
    </Box>
  )
}
