import React, {useId} from 'react'
import {useTranslation} from 'react-i18next'
import {ArrowDownIcon} from '@primer/octicons-react'
import {clsx} from 'clsx'

import {Avatar, Box, Button, Card, GridlineGroup, Heading, Hero, Prose, Stack, Text} from '../../../..'
import avatarHubot from '../../../../fixtures/images/avatar-hubot.png'
import avatarMona from '../../../../fixtures/images/avatar-mona.png'
import {RelatedResources} from '../../shared/RelatedResources/RelatedResources'
import {ResourceBackLink} from '../../shared/ResourceBackLink/ResourceBackLink'
import {ResourceRegistrationForm} from '../../shared/ResourceRegistrationForm/ResourceRegistrationForm'
import {ResourceTagsAndShare} from '../../shared/ResourceTagsAndShare/ResourceTagsAndShare'
import inPersonLondon from '../../fixtures/in-person-london.png'
import webinarOfficeHours from '../../fixtures/webinar-office-hours.png'
import {useSampleRelatedEvents} from '../sampleRelatedEvents'
import styles from './EventDetailPage.module.css'

export type EventDetailPageProps = {
  /** Webinars add a speaker list and drop the location from the event details. */
  eventType: 'in-person' | 'webinar'
  /** Shows the event image beside the title. Otherwise the title is centered with no image. */
  hasHero?: boolean
  /** Plays the hero entrance animation, including the label typing effect. */
  enableAnimation?: boolean
}

/**
 * Detail page with a registration form for an event or webinar, with optional hero artwork.
 */
export function EventDetailPage({eventType, hasHero = false, enableAnimation = true}: EventDetailPageProps) {
  const {t} = useTranslation(['GitHubResourcesEventDetail', 'GitHubResourcesEvents', 'GitHubResources'])
  const relatedEvents = useSampleRelatedEvents()
  const formHeadingId = useId()
  const speakersHeadingId = useId()

  const isWebinar = eventType === 'webinar'
  const image = isWebinar ? webinarOfficeHours : inPersonLondon
  const imageAlt = t(isWebinar ? 'webinarImageAlt' : 'inPersonImageAlt')
  const title = t(isWebinar ? 'webinarTitle' : 'inPersonTitle')
  const eventUrl = isWebinar
    ? 'https://github.com/resources/webinars/appsec-office-hours'
    : 'https://github.com/resources/events/universe-on-the-road-london'
  const metadata = [t('date'), t('time'), ...(isWebinar ? [] : [t('location')])]

  return (
    <Box className={styles.page} backgroundColor="default">
      <ResourceBackLink
        href="iframe.html?id=recipes-github-resources-events-category-index--events-and-webinars&viewMode=story"
        navigationLabel={t('GitHubResources:navigation')}
      >
        {t('GitHubResourcesEvents:heading')}
      </ResourceBackLink>

      <main>
        <Hero
          variant="gridline"
          align={hasHero ? 'start' : 'center'}
          className={clsx(styles.hero, hasHero ? styles.imageHero : styles.centeredHero)}
          enableAnimation={enableAnimation}
        >
          <Hero.Label className={styles.heroLabel}>
            {t(isWebinar ? 'GitHubResourcesEvents:webinar' : 'event')}
          </Hero.Label>
          <Hero.Heading size="2" textWrap="wrap" className={styles.heroHeading}>
            {title}
          </Hero.Heading>
          <Hero.Description>
            <span className={clsx(styles.metadata, styles.metadataLarge)}>
              {metadata.map((item, index) => (
                <React.Fragment key={item}>
                  {index > 0 && ' '}
                  <span className={styles.metadataItem}>
                    <Text as="span" size="300" weight="medium" variant="muted" className={styles.metadataText}>
                      {item}
                    </Text>
                  </span>
                </React.Fragment>
              ))}
            </span>
          </Hero.Description>

          <Hero.ButtonGroup className={clsx(styles.jumpToFormGroup, isWebinar && styles.webinarFormGroup)}>
            <Button
              as="a"
              href={`#${formHeadingId}`}
              // Storybook's <base target="_parent"> would send the hash to the manager window.
              target="_self"
              variant="secondary"
              trailingVisual={<ArrowDownIcon />}
              block
              className={styles.heroButton}
            >
              {t('registrationForm')}
            </Button>
          </Hero.ButtonGroup>
          {hasHero && (
            <Hero.Image
              src={image}
              alt={imageAlt}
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
            <div className={styles.body}>
              <Stack direction="vertical" gap={28} padding="none">
                <Text as="p" size="600" className={styles.lead}>
                  {t('lead')}
                </Text>
                <Prose variant="editorial" enableFullWidth html={t('body')} className={styles.prose} />
              </Stack>
            </div>
            {isWebinar && (
              <section aria-labelledby={speakersHeadingId} className={styles.speakers}>
                <Heading as="h2" size="6" id={speakersHeadingId}>
                  {t('speakers')}
                </Heading>
                <ul className={styles.speakerList}>
                  {[avatarMona, avatarHubot, avatarHubot, avatarMona].map((avatar, index) => (
                    <li key={index} className={styles.speaker}>
                      <Avatar src={avatar} alt="" size={48} shape="circle" />
                      <div className={styles.speakerDetails}>
                        <Text as="p" size="200" weight="medium">
                          {t(`speaker${index + 1}Name`)}
                        </Text>
                        <Text as="p" size="200" variant="muted">
                          {t(`speaker${index + 1}Role`)}
                        </Text>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            <ResourceTagsAndShare
              tags={['ai', 'devops', 'innersource'].map(topic => t(`GitHubResources:${topic}`))}
              url={eventUrl}
              className={styles.footer}
            />
            <Box backgroundColor="subtle" className={styles.formColumn}>
              <ResourceRegistrationForm
                heading={t('registerNow')}
                headingId={formHeadingId}
                submitLabel={t('register')}
              />
            </Box>
          </div>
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
                <Card.Description className={styles.eventCardDescription}>{event.description}</Card.Description>
              </Card>
            </GridlineGroup.Item>
          ))}
        </RelatedResources>
      </main>
    </Box>
  )
}
