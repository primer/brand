import React from 'react'
import type {Meta, StoryObj} from '@storybook/react'
import {INITIAL_VIEWPORTS} from 'storybook/viewport'
import {useTranslation} from 'react-i18next'
import {clsx} from 'clsx'

import {Box, Button, Card, GridlineGroup, Hero, Text} from '../../../..'
import {RelatedResources} from '../../shared/RelatedResources/RelatedResources'
import {ResourceBackLink} from '../../shared/ResourceBackLink/ResourceBackLink'
import {SuccessIcon} from '../../shared/SuccessIcon/SuccessIcon'
import {useSampleRelatedEvents} from '../sampleRelatedEvents'
import styles from './EventSuccessPage.module.css'

const meta = {
  title: 'Recipes/GitHub Resources/Events & Webinars/Registration success',
  id: 'recipes-github-resources-event-success-page',
  parameters: {
    layout: 'fullscreen',
    viewport: {viewports: INITIAL_VIEWPORTS},
  },
} satisfies Meta

export default meta
type Story = StoryObj

export const Default: Story = {
  render: function EventSuccessPage() {
    const {t} = useTranslation(['GitHubResourcesEventSuccess', 'GitHubResourcesEvents', 'GitHubResources'])
    const relatedEvents = useSampleRelatedEvents()

    return (
      <Box className={styles.page} backgroundColor="default">
        <ResourceBackLink
          href="iframe.html?id=recipes-github-resources-events-category-index--events-and-webinars&viewMode=story"
          navigationLabel={t('GitHubResources:navigation')}
        >
          {t('GitHubResourcesEvents:heading')}
        </ResourceBackLink>
        <main>
          <Box borderBlockEndWidth="thin" borderColor="muted" borderStyle="solid">
            <Box backgroundColor="subtle" className={styles.heroSurface}>
              <Hero align="center" variant="gridline" className={styles.hero} enableAnimation>
                <Hero.Eyebrow>
                  <SuccessIcon />
                </Hero.Eyebrow>
                <Hero.Heading size="2">{t('heading')}</Hero.Heading>
                <Hero.Description className={styles.heroMetadata}>
                  <span className={clsx(styles.metadata, styles.metadataLarge)}>
                    {[t('date'), t('time'), t('GitHubResourcesEvents:webinar')].map((item, index) => (
                      <React.Fragment key={item}>
                        {index > 0 && ' '}
                        <span className={styles.metadataItem}>
                          <Text as="span" size="300" weight="medium" variant="muted">
                            {item}
                          </Text>
                        </span>
                      </React.Fragment>
                    ))}
                  </span>
                </Hero.Description>
                <Hero.ButtonGroup className={styles.heroActions}>
                  <Button as="a" href="#" variant="primary">
                    {t('addToCalendar')}
                  </Button>
                </Hero.ButtonGroup>
              </Hero>
            </Box>
          </Box>

          <RelatedResources heading={t('GitHubResourcesEvents:exploreEvents')}>
            {relatedEvents.map(event => (
              <GridlineGroup.Item key={`${event.title}-${event.metadata.join('-')}`} span={{xsmall: 12, large: 4}}>
                <Card
                  href={event.href}
                  variant="minimal"
                  fullWidth
                  ctaText={t('GitHubResources:readMore')}
                  className={styles.eventCard}
                >
                  <Card.Image src={event.image} alt="" aspectRatio="custom" />
                  {/* TODO: Card has no metadata slot, so Card.Tokens holds event metadata and the CSS moves it below the heading. */}
                  <Card.Tokens className={styles.eventCardTokens}>
                    <ul className={styles.metadata}>
                      {event.metadata.map(item => (
                        <li key={item} className={styles.metadataItem}>
                          <Text as="span" size="200" variant="muted">
                            {item}
                          </Text>
                        </li>
                      ))}
                    </ul>
                  </Card.Tokens>
                  <Card.Heading as="h3" textWrap="wrap" className={styles.eventCardHeading}>
                    {event.title}
                  </Card.Heading>
                  <Card.Description>{event.description}</Card.Description>
                </Card>
              </GridlineGroup.Item>
            ))}
          </RelatedResources>
        </main>
      </Box>
    )
  },
}
