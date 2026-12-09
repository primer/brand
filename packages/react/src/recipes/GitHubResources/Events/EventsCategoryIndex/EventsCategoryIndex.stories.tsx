import React, {useRef, useState} from 'react'
import type {Meta, StoryObj} from '@storybook/react'
import {INITIAL_VIEWPORTS} from 'storybook/viewport'
import {useTranslation} from 'react-i18next'
import {CommunityIcon} from '@primer/octovisuals-react'
import {clsx} from 'clsx'

import {
  Box,
  Card,
  GridlineGroup,
  Heading,
  Hero,
  Image,
  Link,
  Pagination,
  SubNav,
  Text,
  Token,
  type PaginationProps,
} from '../../../..'
import {ResourceFilters, type ResourceFilterValues} from '../../shared/Filters/ResourceFilters'
import {ResourceNoResults} from '../../shared/ResourceNoResults/ResourceNoResults'
import featuredUniverse from '../../fixtures/featured-universe.png'
import inPersonParis from '../../fixtures/in-person-paris.png'
import landscapeActions from '../../fixtures/landscape-actions.png'
import speakerAgentMode from '../../fixtures/speaker-agent-mode.png'
import speakerDevops from '../../fixtures/speaker-devops.png'
import speakerSupplyChain from '../../fixtures/speaker-supply-chain.png'
import wallpaperCopilot from '../../fixtures/wallpaper-copilot.png'
import wallpaperMona from '../../fixtures/wallpaper-mona.png'
import wallpaperSecurity from '../../fixtures/wallpaper-security.png'
import webinarOfficeHours from '../../fixtures/webinar-office-hours.png'
import {AnimatedCommunityIcon} from './AnimatedCommunityIcon'
import styles from './EventsCategoryIndex.module.css'

type StoryArgs = {
  initiallyOpenFilters: boolean
  initialDraftFilters?: ResourceFilterValues
  showFeaturedEvent: boolean
  showNoResults?: boolean
}

const meta = {
  title: 'Recipes/GitHub Resources/Events & Webinars/Category',
  id: 'recipes-github-resources-events-category-index',
  args: {initiallyOpenFilters: false, showFeaturedEvent: false},
  parameters: {
    layout: 'fullscreen',
    viewport: {viewports: INITIAL_VIEWPORTS},
  },
} satisfies Meta<StoryArgs>

export default meta
type Story = StoryObj<StoryArgs>

type EventFormat = 'inPerson' | 'webinar'
type EventRegion = 'amer' | 'emea' | 'apac'
type EventTopic = 'ai' | 'devops' | 'security'
type EventAvailability = 'live' | 'onDemand'

type SampleEvent = {
  format: EventFormat
  region: EventRegion
  topic: EventTopic
  availability: EventAvailability
}

type Filters = {
  formats: string[]
  regions: string[]
  topics: string[]
  availability: string[]
}

export const EventsAndWebinars: Story = {
  name: 'Default',
  render: function EventsCategoryIndex({
    initiallyOpenFilters,
    initialDraftFilters,
    showFeaturedEvent,
    showNoResults = false,
  }) {
    const {t} = useTranslation(['GitHubResourcesEvents', 'GitHubResources', 'SubNav'])
    const [appliedFilters, setAppliedFilters] = useState<Filters>({
      formats: [],
      regions: [],
      topics: [],
      availability: [],
    })
    const [currentPage, setCurrentPage] = useState(1)
    const [resultsRevision, setResultsRevision] = useState(0)
    const [showEmptyState, setShowEmptyState] = useState(showNoResults)
    const resultsRef = useRef<HTMLDivElement>(null)

    const pageSize = 12
    const regionKeys: EventRegion[] = ['amer', 'emea', 'apac']
    const topicKeys: EventTopic[] = ['ai', 'devops', 'security']
    const subNavTopicKeys = [
      'ai',
      'cloud',
      'devops',
      'actions',
      'advancedSecurity',
      'enterprise',
      'innersource',
      'openSource',
      'security',
      'softwareDevelopment',
    ] as const
    const inPersonLocationKeys: Record<EventRegion, string> = {
      amer: 'eventLocationNewYork',
      emea: 'eventLocation',
      apac: 'eventLocationTokyo',
    }
    // Mixes the asset generator's speaker cards, landscapes and wallpapers, as an events team would publish them.
    const copilotWorkshop = {image: wallpaperCopilot, titleKey: 'copilotWorkshopTitle'} as const
    const inPersonEvents = [
      {image: inPersonParis, titleKey: 'universeParisTitle'},
      copilotWorkshop,
      {image: speakerSupplyChain, titleKey: 'supplyChainTitle'},
      {image: wallpaperSecurity, titleKey: 'securityWorkshopTitle'},
    ] as const
    const webinars = [
      {image: webinarOfficeHours, titleKey: 'securityOfficeHoursTitle'},
      {image: speakerAgentMode, titleKey: 'copilotAgentModeTitle'},
      {image: landscapeActions, titleKey: 'actionsTitle'},
      {image: speakerDevops, titleKey: 'enterpriseDevopsTitle'},
      {image: wallpaperMona, titleKey: 'openSourceTitle'},
    ] as const
    const leadingEvents: SampleEvent[] = [
      {format: 'inPerson', region: 'emea', topic: 'ai', availability: 'live'},
      {format: 'webinar', region: 'amer', topic: 'security', availability: 'onDemand'},
      {format: 'webinar', region: 'apac', topic: 'devops', availability: 'onDemand'},
      {format: 'inPerson', region: 'emea', topic: 'ai', availability: 'live'},
    ]
    // Repeat sample content to demonstrate a 15-page collection without a backend.
    const events = Array.from({length: 180}, (_, index) => {
      const sample: SampleEvent = leadingEvents[index] ?? {
        format: index % 2 === 0 ? 'webinar' : 'inPerson',
        region: regionKeys[index % regionKeys.length],
        topic: topicKeys[Math.floor(index / 2) % topicKeys.length],
        availability: index % 5 === 0 ? 'live' : 'onDemand',
      }
      const examples = sample.format === 'webinar' ? webinars : inPersonEvents
      const example = examples[Math.floor(index / 2) % examples.length]

      return {
        ...sample,
        ...(example.titleKey === 'universeParisTitle' && sample.region !== 'emea' ? copilotWorkshop : example),
        id: index,
      }
    })
    // Universe is a live, in-person conference, so the filters apply to it like any other event.
    const featuredEvent: SampleEvent = {
      format: 'inPerson',
      region: 'amer',
      topic: 'ai',
      availability: 'live',
    }

    const matchesFilter = (selected: string[], value: string) => selected.length === 0 || selected.includes(value)
    const matchesFilters = (filters: Filters, event: SampleEvent) =>
      matchesFilter(filters.formats, event.format) &&
      matchesFilter(filters.regions, event.region) &&
      matchesFilter(filters.topics, event.topic) &&
      matchesFilter(filters.availability, event.availability)

    const filterGroups = [
      {
        key: 'formats' as const,
        label: t('eventType'),
        options: [
          {value: 'inPerson', label: t('inPerson')},
          {value: 'webinar', label: t('webinar')},
        ],
      },
      {
        key: 'regions' as const,
        label: t('region'),
        options: regionKeys.map(value => ({value, label: t(value)})),
      },
      {
        key: 'topics' as const,
        label: t('topic'),
        options: topicKeys.map(value => ({value, label: t(`GitHubResources:${value}`)})),
      },
      {
        key: 'availability' as const,
        label: t('availability'),
        options: [
          {value: 'live', label: t('live')},
          {value: 'onDemand', label: t('onDemand')},
        ],
      },
    ]
    const navigation = [
      {label: t('GitHubResources:businessInsights'), href: 'https://github.com/resources/insights'},
      {label: t('GitHubResources:customerStories'), href: 'https://github.com/customer-stories'},
      {label: t('GitHubResources:heading'), href: 'https://github.com/resources/whitepapers'},
      {label: t('GitHubResources:events'), href: 'https://github.com/resources/events', current: true},
    ]

    const filteredEvents = events.filter(event => matchesFilters(appliedFilters, event))
    const isFeaturedEventIncluded = showFeaturedEvent && matchesFilters(appliedFilters, featuredEvent)
    const isFeaturedEventVisible = isFeaturedEventIncluded && currentPage === 1
    const resultCount = filteredEvents.length + Number(isFeaturedEventIncluded)
    const pageCount = showEmptyState ? 0 : Math.ceil(filteredEvents.length / pageSize)
    const visibleEvents = filteredEvents.slice((currentPage - 1) * pageSize, currentPage * pageSize)

    const handleApplyFilters = (filters: ResourceFilterValues) => {
      setAppliedFilters({
        formats: filters.formats,
        regions: filters.regions,
        topics: filters.topics,
        availability: filters.availability,
      })
      setCurrentPage(1)
      setResultsRevision(revision => revision + 1)
      setShowEmptyState(false)
    }

    const handleResetFilters = () => {
      handleApplyFilters({formats: [], regions: [], topics: [], availability: []})
      resultsRef.current?.focus()
    }

    const handlePageChange = (event: React.MouseEvent, page: number) => {
      event.preventDefault()
      setCurrentPage(page)
      setResultsRevision(revision => revision + 1)
      resultsRef.current?.focus()
      resultsRef.current?.scrollIntoView({block: 'start'})
    }

    const getPageAttributes: NonNullable<PaginationProps['pageAttributesBuilder']> = (number, page) => ({
      'aria-label':
        page.type === 'PREV'
          ? t('GitHubResources:previousPage')
          : page.type === 'NEXT'
          ? t('GitHubResources:nextPage')
          : `${t('GitHubResources:page')} ${number}`,
    })

    return (
      <Box className={styles.page} backgroundColor="default">
        <div className={styles.navigation}>
          <SubNav
            fullWidth
            className={styles.navigationInner}
            aria-label={t('GitHubResources:navigation')}
            menuLabels={{
              menuLabel: t('SubNav:menu_label'),
              closeLabel: t('SubNav:close_label'),
              activeLabel: t('SubNav:active_label'),
              closeActiveLabel: t('SubNav:close_active_label'),
              overflowMenuLabel: t('SubNav:overflow_menu_label'),
            }}
          >
            <SubNav.Heading href="https://github.com/resources">{t('GitHubResources:resources')}</SubNav.Heading>
            {navigation.map(item => (
              <SubNav.Link key={item.href} href={item.href} aria-current={item.current ? 'page' : undefined}>
                {item.label}
              </SubNav.Link>
            ))}
            <SubNav.Link href="https://github.com/resources/articles">
              {t('GitHubResources:topics')}
              <SubNav.SubMenu aria-label={t('GitHubResources:topics')} className={styles.topicsMenu}>
                {subNavTopicKeys.map(topic => (
                  <SubNav.Link key={topic} href={`https://github.com/resources/articles/${topic}`}>
                    {t(`GitHubResources:${topic}`)}
                  </SubNav.Link>
                ))}
              </SubNav.SubMenu>
            </SubNav.Link>
          </SubNav>
        </div>

        <main>
          <Box borderBlockEndWidth="thick" borderStyle="solid" className={styles.heroFrame}>
            {/* Storybook reloads the whole frame for the No results story. Visitors reach that state by filtering, so the
                hero has already animated and shouldn't play again. */}
            <Hero enableAnimation={!showNoResults} variant="gridline" align="center" className={styles.hero}>
              <Hero.Eyebrow>
                <Text as="p" className={styles.heroEyebrow}>
                  {/* Playwright can't fast-forward SMIL, so visual tests (NODE_ENV=test) render the final frame. */}
                  {showNoResults || process.env.NODE_ENV === 'test' ? (
                    <CommunityIcon size={64} aria-hidden="true" />
                  ) : (
                    <AnimatedCommunityIcon />
                  )}
                </Text>
              </Hero.Eyebrow>
              <Hero.Heading size="2" className={styles.heroHeading}>
                {t('heading')}
              </Hero.Heading>
              <Hero.Description size="200" className={styles.heroDescription}>
                {t('description')}
              </Hero.Description>
            </Hero>
          </Box>

          <Box borderBlockEndWidth="thin" borderColor="muted" borderStyle="solid">
            <div className={clsx(styles.container, styles.collection)}>
              <ResourceFilters
                groups={filterGroups}
                appliedFilters={appliedFilters}
                initialDraftFilters={initialDraftFilters}
                initiallyOpen={initiallyOpenFilters}
                labels={{
                  filters: t('GitHubResources:filters'),
                  closeFilters: t('GitHubResources:closeFilters'),
                  clearAll: t('GitHubResources:clearAll'),
                  apply: t('GitHubResources:apply'),
                }}
                onApply={handleApplyFilters}
              />
              <div
                ref={resultsRef}
                tabIndex={-1}
                role="region"
                aria-label={t('GitHubResources:results')}
                className={styles.results}
              >
                <div role="status" className="visually-hidden">
                  {resultsRevision > 0 && (
                    <span key={resultsRevision}>
                      {resultCount
                        ? t('GitHubResources:resultsCount', {count: resultCount})
                        : t('GitHubResources:noResultsHeading')}
                    </span>
                  )}
                </div>
                {showEmptyState || (visibleEvents.length === 0 && !isFeaturedEventVisible) ? (
                  <ResourceNoResults
                    key={resultsRevision}
                    heading={t('GitHubResources:noResultsHeading')}
                    description={t('GitHubResources:noResultsDescription')}
                    resetLabel={t('GitHubResources:resetFilters')}
                    onReset={handleResetFilters}
                  />
                ) : (
                  <GridlineGroup
                    key={resultsRevision}
                    outerBorder="none"
                    fullWidth
                    enableAnimation
                    initialAnimationDelay={resultsRevision === 0 ? 750 : 0}
                    className={styles.resultsGroup}
                  >
                    {isFeaturedEventVisible && (
                      <GridlineGroup.Item span={12} className={styles.featured}>
                        <div className={styles.featuredContent}>
                          <div className={styles.featuredText}>
                            <Token variant="accent">{t('live')}</Token>
                            <Heading as="h2" size="5" className={styles.featuredHeading}>
                              {t('featuredTitle')}
                            </Heading>
                            <ul className={clsx(styles.metadata, styles.featuredMetadata)}>
                              {[t('eventDate'), t('featuredTime'), t('conference')].map(item => (
                                <li key={item} className={styles.metadataItem}>
                                  <Text as="span" size="200" variant="muted">
                                    {item}
                                  </Text>
                                </li>
                              ))}
                            </ul>
                            <Text as="p" size="200" variant="muted" className={styles.featuredDescription}>
                              {t('eventDescription')}
                            </Text>
                            <Link href="https://github.com/universe" variant="accent" className={styles.featuredLink}>
                              {t('joinNow')}
                            </Link>
                          </div>
                          <Image src={featuredUniverse} alt="" aspectRatio="custom" className={styles.featuredImage} />
                        </div>
                      </GridlineGroup.Item>
                    )}
                    {visibleEvents.map(event => (
                      <GridlineGroup.Item key={event.id} span={{xsmall: 12, medium: 6}}>
                        <Card
                          href="https://github.com/resources/events"
                          variant="minimal"
                          fullWidth
                          ctaText={t('GitHubResources:readMore')}
                          className={styles.eventCard}
                        >
                          <Card.Image src={event.image} alt="" aspectRatio="custom" />
                          <Card.Tokens className={styles.eventCardTokens}>
                            <ul className={styles.metadata}>
                              {[
                                t('eventDate'),
                                t('eventTime'),
                                event.format === 'inPerson' ? t(inPersonLocationKeys[event.region]) : t('webinar'),
                              ].map(item => (
                                <li key={item} className={styles.metadataItem}>
                                  <Text as="span" size="200" variant="muted">
                                    {item}
                                  </Text>
                                </li>
                              ))}
                            </ul>
                          </Card.Tokens>
                          <Card.Heading as="h2" textWrap="wrap" className={styles.eventCardHeading}>
                            {t(event.titleKey)}
                          </Card.Heading>
                          <Card.Description className={styles.eventCardDescription}>
                            {t('eventDescription')}
                          </Card.Description>
                        </Card>
                      </GridlineGroup.Item>
                    ))}
                  </GridlineGroup>
                )}
              </div>
            </div>
          </Box>
          {pageCount > 1 && (
            <Box paddingBlockStart={60} paddingBlockEnd={60} paddingInlineStart={16} paddingInlineEnd={16}>
              <Pagination
                pageCount={pageCount}
                currentPage={currentPage}
                aria-label={t('GitHubResources:pagination')}
                labels={{
                  prev: t('GitHubResources:previous'),
                  next: t('GitHubResources:next'),
                  prevAriaLabel: t('GitHubResources:previousPage'),
                  nextAriaLabel: t('GitHubResources:nextPage'),
                }}
                pageAttributesBuilder={getPageAttributes}
                onPageChange={handlePageChange}
              />
            </Box>
          )}
        </main>
      </Box>
    )
  },
}

export const NoResults: Story = {
  ...EventsAndWebinars,
  name: 'No results',
  args: {showNoResults: true},
}

export const EventsAndWebinarsFeatured: Story = {
  ...EventsAndWebinars,
  name: 'Featured live event',
  args: {showFeaturedEvent: true},
}
