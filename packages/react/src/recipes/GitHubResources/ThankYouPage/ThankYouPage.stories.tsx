import React, {useId} from 'react'
import type {Meta, StoryObj} from '@storybook/react'
import {INITIAL_VIEWPORTS} from 'storybook/viewport'
import {useTranslation} from 'react-i18next'
import {CheckCircleIcon} from '@primer/octovisuals-react'

import {Box, Button, Card, GridlineGroup, Heading, Hero, Link, Stack, Text, Token} from '../../..'
import aiAtScale from './fixtures/ai-at-scale.png'
import applicationModernization from './fixtures/application-modernization.png'
import styles from './ThankYouPage.module.css'

const meta = {
  title: 'Recipes/GitHub Resources/Thank You Page',
  parameters: {
    layout: 'fullscreen',
    viewport: {viewports: INITIAL_VIEWPORTS},
  },
} satisfies Meta

export default meta
type Story = StoryObj

// Adapt the example copy, links, and recommendations for the resource or event.
const backHref = 'iframe.html?id=recipes-github-resources-category-index--ebooks-and-whitepapers&viewMode=story'

const resources = [
  {
    headingKey: 'GitHubResources:scaleHeading',
    descriptionKey: 'scaleDescription',
    tagKey: 'GitHubResources:ebook',
    image: aiAtScale,
    href: 'https://resources.github.com/ai/',
  },
  {
    headingKey: 'GitHubResources:astrazenecaHeading',
    descriptionKey: 'astrazenecaDescription',
    tagKey: 'GitHubResources:whitepaper',
    image: applicationModernization,
    href: 'https://github.com/customer-stories/astrazeneca',
  },
  {
    headingKey: 'GitHubResources:cathayHeading',
    descriptionKey: 'cathayDescription',
    tagKey: 'GitHubResources:ebook',
    image: aiAtScale,
    href: 'https://github.com/customer-stories/cathay-pacific',
  },
]

export const Light: Story = {
  render: function ThankYouPage() {
    const {t} = useTranslation(['GitHubResourcesThankYouPage', 'GitHubResources'])
    const resourcesHeadingId = useId()
    const checkMaskId = useId()

    return (
      <Box className={styles.page} backgroundColor="default">
        <nav aria-label={t('GitHubResources:navigation')}>
          <Stack direction="horizontal" gap="none" padding="none" className={styles.navigationInner}>
            <Stack direction="horizontal" alignItems="center" gap="none" padding="none" className={styles.backLink}>
              <Link size="small" arrowDirection="start" href={backHref}>
                {t('GitHubResources:heading')}
              </Link>
            </Stack>
          </Stack>
        </nav>
        <main>
          <Box borderBlockStartWidth="thin" borderBlockEndWidth="thin" borderColor="muted" borderStyle="solid">
            <Box backgroundColor="subtle" className={styles.heroSurface}>
              <Hero align="center" variant="gridline" className={styles.hero} enableAnimation>
                <Hero.Eyebrow>
                  <Stack direction="horizontal" gap="none" padding="none" className={styles.successIcon}>
                    <Text>
                      <svg aria-hidden="true" focusable="false" width="0" height="0" className={styles.maskDefinitions}>
                        <defs>
                          <mask id={checkMaskId} maskUnits="userSpaceOnUse" x="0" y="0" width="96" height="96">
                            <path
                              className={styles.checkMaskStroke}
                              d="M27.95 53.55 L40.15 63.79 L67.79 31.43"
                              fill="none"
                              stroke="white"
                              strokeWidth="16"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              pathLength={1}
                            />
                          </mask>
                        </defs>
                      </svg>
                      <CheckCircleIcon
                        aria-hidden="true"
                        width={64}
                        height={64}
                        className={styles.successIconGraphic}
                        style={{'--success-check-mask': `url(#${checkMaskId})`} as React.CSSProperties}
                      />
                    </Text>
                  </Stack>
                </Hero.Eyebrow>
                <Hero.Heading size="2" textWrap="wrap">
                  {t('heading')}
                  <br className={styles.desktopBreak} /> {t('headingContinuation')}
                </Hero.Heading>

                <Hero.Description className={styles.confirmation}>{t('confirmation')}</Hero.Description>

                <Hero.ButtonGroup className={styles.heroActions}>
                  <Button as="a" href="#" variant="primary">
                    {t('action')}
                  </Button>
                </Hero.ButtonGroup>
              </Hero>
            </Box>
          </Box>

          <section aria-labelledby={resourcesHeadingId}>
            <Box paddingInlineStart={20} paddingInlineEnd={20} className={styles.resourcesIntro}>
              <Heading as="h2" size="3" id={resourcesHeadingId}>
                {t('explore')}
              </Heading>
            </Box>
            <Box className={styles.cardFrame}>
              <Box className={styles.cardContainer}>
                <GridlineGroup outerBorder="inline" fullWidth>
                  {resources.map(card => (
                    <GridlineGroup.Item key={card.headingKey} span={{xsmall: 12, large: 4}}>
                      <Card
                        href={card.href}
                        variant="minimal"
                        fullWidth
                        ctaText={t('GitHubResources:readMore')}
                        className={styles.card}
                      >
                        <Card.Image src={card.image} alt="" aspectRatio="custom" />
                        <Card.Tokens className={styles.cardTokens}>
                          <Token className={styles.resourceToken}>{t(card.tagKey)}</Token>
                        </Card.Tokens>
                        <Card.Heading as="h3" textWrap="wrap">
                          {t(card.headingKey)}
                        </Card.Heading>
                        <Card.Description className={styles.cardDescription}>{t(card.descriptionKey)}</Card.Description>
                      </Card>
                    </GridlineGroup.Item>
                  ))}
                </GridlineGroup>
              </Box>
            </Box>
          </section>
        </main>
      </Box>
    )
  },
}

export const NarrowLight: Story = {
  ...Light,
  globals: {
    viewport: {
      value: 'mobile2',
      isRotated: false,
    },
  },
}

export const Tablet: Story = {
  ...Light,
  globals: {
    viewport: {
      value: 'ipad',
      isRotated: false,
    },
  },
}
