import React, {useId} from 'react'
import {useTranslation} from 'react-i18next'
import {ArrowDownIcon} from '@primer/octicons-react'
import {clsx} from 'clsx'

import {
  AnimationProvider,
  Box,
  Button,
  Card,
  GridlineGroup,
  Heading,
  Hero,
  Image,
  Prose,
  Stack,
  Text,
  Token,
} from '../../../..'
import {ResourceBackLink} from '../../shared/ResourceBackLink/ResourceBackLink'
import {ResourceRegistrationForm} from '../../shared/ResourceRegistrationForm/ResourceRegistrationForm'
import {ResourceTagsAndShare} from '../../shared/ResourceTagsAndShare/ResourceTagsAndShare'
import aiAtScale from '../../fixtures/ai-at-scale.png'
import applicationModernization from '../../fixtures/application-modernization.png'
import whitepaperEvaluation from '../../fixtures/whitepaper-evaluation.svg'
import styles from './ResourceDetailPage.module.css'

type ResourceDetailPageProps = {
  resourceType: 'ebook' | 'whitepaper'
  /** Plays the hero entrance animation, including the label typing effect. */
  enableAnimation?: boolean
}

export function ResourceDetailPage({resourceType, enableAnimation = true}: ResourceDetailPageProps) {
  const {t, i18n} = useTranslation(['GitHubResourcesEbookDetail', 'GitHubResources'])
  const isWhitepaper = resourceType === 'whitepaper'
  const resourceUrl = isWhitepaper
    ? 'https://github.com/resources/whitepapers/ai-assisted-development'
    : 'https://github.com/resources/whitepapers/ai-driven-application-modernization'
  const formHeading = t(isWhitepaper ? 'getAnalysis' : 'getEbook')
  const formHeadingId = useId()
  const resourcesHeadingId = useId()
  const publicationDate = new Intl.DateTimeFormat(i18n.language, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(new Date('2026-02-10T00:00:00Z'))

  return (
    <Box className={styles.page} backgroundColor="default">
      <ResourceBackLink
        href="iframe.html?id=recipes-github-resources-category-index--ebooks-and-whitepapers&viewMode=story"
        navigationLabel={t('GitHubResources:navigation')}
      >
        {t('GitHubResources:heading')}
      </ResourceBackLink>

      <main>
        <Hero
          variant="gridline"
          align={isWhitepaper ? 'center' : 'start'}
          className={clsx(styles.hero, isWhitepaper && styles.whitepaperHero)}
          enableAnimation={enableAnimation}
        >
          <Hero.Label className={styles.heroLabel}>
            {t(isWhitepaper ? 'GitHubResources:whitepaper' : 'GitHubResources:ebook')}
          </Hero.Label>
          <Hero.Heading size="2" textWrap="wrap" className={styles.heroHeading}>
            {t(isWhitepaper ? 'whitepaperHeading' : 'GitHubResources:modernizationHeading')}
          </Hero.Heading>
          <Hero.Description className={styles.metadata}>
            {!isWhitepaper && <Token variant="outline">{t('GitHubResources:new')}</Token>}
            <time dateTime="2026-02-10">{publicationDate}</time>
          </Hero.Description>
          <Hero.ButtonGroup className={styles.jumpToFormGroup}>
            <Button
              as="a"
              href={`#${formHeadingId}`}
              // Storybook's <base target="_parent"> would send the hash to the manager window.
              target="_self"
              variant="secondary"
              trailingVisual={<ArrowDownIcon />}
              block
              className={styles.jumpToForm}
            >
              {formHeading}
            </Button>
          </Hero.ButtonGroup>
          {!isWhitepaper && (
            <Hero.Image
              src={applicationModernization}
              alt=""
              position="inline-end"
              padding="none"
              className={styles.heroImage}
              // Opts the cover out of the Hero's slide-in; the text still animates.
              animate={undefined}
            />
          )}
        </Hero>

        <Box borderBlockEndWidth="thin" borderColor="muted" borderStyle="solid">
          <div className={clsx(styles.container, styles.content)}>
            <Stack direction="vertical" gap="none" padding="none" className={styles.article}>
              <Stack direction="vertical" gap={40} padding="none" className={styles.body}>
                <Stack direction="vertical" gap={28} padding="none">
                  <Text as="p" size="600" className={styles.lead}>
                    {t(isWhitepaper ? 'whitepaperLead' : 'ebookLead')}
                  </Text>
                  <Prose
                    variant="editorial"
                    enableFullWidth
                    html={t(isWhitepaper ? 'whitepaperBodyIntro' : 'ebookBody')}
                    className={styles.prose}
                  />
                </Stack>
                {isWhitepaper && (
                  <>
                    <figure className={styles.whitepaperFigure} aria-label={t('whitepaperFigureAlt')}>
                      <Box
                        backgroundColor="subtle"
                        borderColor="subtle"
                        borderWidth="thin"
                        borderStyle="solid"
                        borderRadius="medium"
                        padding={8}
                      >
                        <Image
                          src={whitepaperEvaluation}
                          alt=""
                          className={styles.whitepaperFigureImage}
                          borderRadius="small"
                        />
                      </Box>
                    </figure>
                    <Prose
                      variant="editorial"
                      enableFullWidth
                      html={t('whitepaperBodyNotes')}
                      className={styles.prose}
                    />
                  </>
                )}
              </Stack>
              <ResourceTagsAndShare
                tags={['ai', 'devops', 'innersource'].map(topic => t(`GitHubResources:${topic}`))}
                url={resourceUrl}
                className={styles.articleFooter}
              />
            </Stack>

            <Box backgroundColor="subtle" className={styles.formColumn}>
              <ResourceRegistrationForm heading={formHeading} headingId={formHeadingId} submitLabel={t('submit')} />
            </Box>
          </div>
        </Box>

        <section aria-labelledby={resourcesHeadingId}>
          <AnimationProvider runOnce>
            <Box className={styles.resourcesIntro}>
              <Heading as="h2" size="3" id={resourcesHeadingId}>
                {t('explore')}
              </Heading>
            </Box>
            <Box borderBlockStartWidth="thin" borderBlockEndWidth="thin" borderColor="muted" borderStyle="solid">
              <div className={clsx(styles.container, styles.related)}>
                <GridlineGroup fullWidth outerBorder="inline">
                  <GridlineGroup.Item span={{xsmall: 12, large: 4}}>
                    <Box animate="slide-in-up">
                      <Card
                        href="https://resources.github.com/ai/"
                        variant="minimal"
                        fullWidth
                        ctaText={t('GitHubResources:readMore')}
                        className={styles.card}
                      >
                        <Card.Image src={aiAtScale} alt="" aspectRatio="custom" />
                        <Card.Tokens className={styles.cardTokens}>
                          <Token>{t('GitHubResources:ebook')}</Token>
                        </Card.Tokens>
                        <Card.Heading as="h3" textWrap="wrap" className={styles.cardHeading}>
                          {t('GitHubResources:scaleHeading')}
                        </Card.Heading>
                      </Card>
                    </Box>
                  </GridlineGroup.Item>
                  <GridlineGroup.Item span={{xsmall: 12, large: 4}}>
                    <Box animate="slide-in-up">
                      <Card
                        href="https://github.com/customer-stories/astrazeneca"
                        variant="minimal"
                        fullWidth
                        ctaText={t('GitHubResources:readMore')}
                        className={styles.card}
                      >
                        <Card.Image src={applicationModernization} alt="" aspectRatio="custom" />
                        <Card.Tokens className={styles.cardTokens}>
                          <Token>{t('GitHubResources:whitepaper')}</Token>
                        </Card.Tokens>
                        <Card.Heading as="h3" textWrap="wrap" className={styles.cardHeading}>
                          {t('GitHubResources:astrazenecaHeading')}
                        </Card.Heading>
                      </Card>
                    </Box>
                  </GridlineGroup.Item>
                  <GridlineGroup.Item span={{xsmall: 12, large: 4}}>
                    <Box animate="slide-in-up">
                      <Card
                        href="https://github.com/customer-stories/cathay-pacific"
                        variant="minimal"
                        fullWidth
                        ctaText={t('GitHubResources:readMore')}
                        className={styles.card}
                      >
                        <Card.Image src={aiAtScale} alt="" aspectRatio="custom" />
                        <Card.Tokens className={styles.cardTokens}>
                          <Token>{t('GitHubResources:ebook')}</Token>
                        </Card.Tokens>
                        <Card.Heading as="h3" textWrap="wrap" className={styles.cardHeading}>
                          {t('GitHubResources:cathayHeading')}
                        </Card.Heading>
                      </Card>
                    </Box>
                  </GridlineGroup.Item>
                </GridlineGroup>
              </div>
            </Box>
          </AnimationProvider>
        </section>
      </main>
    </Box>
  )
}
