import React, {useId} from 'react'
import type {Meta, StoryObj} from '@storybook/react'
import {INITIAL_VIEWPORTS} from 'storybook/viewport'
import {useTranslation} from 'react-i18next'

import {Box, Button, Card, GridlineGroup, Heading, Hero, Token} from '../../../..'
import {ResourceBackLink} from '../../shared/ResourceBackLink/ResourceBackLink'
import {SuccessIcon} from '../../shared/SuccessIcon/SuccessIcon'
import aiAtScale from '../../fixtures/ai-at-scale.png'
import applicationModernization from '../../fixtures/application-modernization.png'
import styles from './ThankYouPage.module.css'

const meta = {
  title: 'Recipes/GitHub Resources/Ebooks & Whitepapers/Download success',
  id: 'recipes-github-resources-thank-you-page',
  parameters: {
    layout: 'fullscreen',
    viewport: {viewports: INITIAL_VIEWPORTS},
  },
} satisfies Meta

export default meta
type Story = StoryObj

// Adapt the example copy, links, and recommendations for the resource or event.
export const Light: Story = {
  name: 'Default',
  render: function ThankYouPage() {
    const {t} = useTranslation(['GitHubResourcesThankYouPage', 'GitHubResources'])
    const resourcesHeadingId = useId()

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

    return (
      <Box className={styles.page} backgroundColor="default">
        <ResourceBackLink
          href="iframe.html?id=recipes-github-resources-category-index--ebooks-and-whitepapers&viewMode=story"
          navigationLabel={t('GitHubResources:navigation')}
        >
          {t('GitHubResources:heading')}
        </ResourceBackLink>
        <main>
          <Box borderBlockEndWidth="thin" borderColor="muted" borderStyle="solid">
            <Box backgroundColor="subtle" className={styles.heroSurface}>
              <Hero align="center" variant="gridline" className={styles.hero} enableAnimation>
                <Hero.Eyebrow>
                  <SuccessIcon />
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
