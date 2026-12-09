import React, {useRef, useState} from 'react'
import type {Meta, StoryObj} from '@storybook/react'
import {INITIAL_VIEWPORTS} from 'storybook/viewport'
import {useTranslation} from 'react-i18next'
import {DocumentIcon} from '@primer/octovisuals-react'
import {clsx} from 'clsx'

import {Box, Card, GridlineGroup, Hero, Pagination, SubNav, Text, Token, type PaginationProps} from '../../../..'
import {ResourceFilters, type ResourceFilterValues} from '../../shared/Filters/ResourceFilters'
import {ResourceNoResults} from '../../shared/ResourceNoResults/ResourceNoResults'
import wallpaperOne from '../../fixtures/wallpaper-1.png'
import wallpaperTwo from '../../fixtures/wallpaper-2.png'
import styles from './SeoCategoryIndex.module.css'

type StoryArgs = {
  initiallyOpenFilters: boolean
  initialTopics: string[]
  showNoResults?: boolean
}

const meta = {
  title: 'Recipes/GitHub Resources/SEO Topics & Articles/Category',
  id: 'recipes-github-resources-seo-category-index',
  args: {initiallyOpenFilters: false, initialTopics: []},
  parameters: {
    layout: 'fullscreen',
    viewport: {viewports: INITIAL_VIEWPORTS},
  },
} satisfies Meta<StoryArgs>

export default meta
type Story = StoryObj<StoryArgs>

export const Light: Story = {
  name: 'Default',
  render: function SeoCategoryIndex({initiallyOpenFilters, initialTopics, showNoResults = false}) {
    const {t} = useTranslation(['GitHubResourcesSeoTopics', 'GitHubResources', 'SubNav'])
    const [appliedTopics, setAppliedTopics] = useState<string[]>([])
    const [currentPage, setCurrentPage] = useState(1)
    const [resultsRevision, setResultsRevision] = useState(0)
    const [showEmptyState, setShowEmptyState] = useState(showNoResults)
    const resultsRef = useRef<HTMLDivElement>(null)
    // Match Events; keep CSS and SMIL on the same timeline.
    const iconAnimationDelay = 1200
    const iconAnimationStyle: React.CSSProperties & {'--document-animation-delay': string} = {
      '--document-animation-delay': `${iconAnimationDelay}ms`,
    }
    const animateIcon = !showNoResults && process.env.NODE_ENV !== 'test'

    const pageSize = 12
    const menuTopicKeys = [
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
    const sampleArticles = [
      {
        key: 'learning',
        tokenKey: 'ai',
        topics: ['ai', 'softwareDevelopment'],
        href: 'https://github.com/resources/articles?topic=ai',
        image: wallpaperOne,
      },
      {
        key: 'sast',
        tokenKey: 'security',
        topics: ['security', 'devops', 'softwareDevelopment'],
        href: 'https://github.com/resources/articles/what-is-sast',
        image: wallpaperTwo,
      },
    ]
    // Repeat the design's sample content to demonstrate its 15-page collection without a backend.
    const articles = Array.from({length: 180}, (_, index) => ({
      ...sampleArticles[index % sampleArticles.length],
      id: index,
    }))

    const navigation = [
      {label: t('GitHubResources:businessInsights'), href: 'https://github.com/resources/insights'},
      {label: t('GitHubResources:customerStories'), href: 'https://github.com/customer-stories'},
      {label: t('GitHubResources:heading'), href: 'https://github.com/resources/whitepapers'},
      {label: t('GitHubResources:events'), href: 'https://github.com/resources/events'},
    ]
    const filterGroups = [
      {
        key: 'topics',
        label: t('topic'),
        options: (['ai', 'softwareDevelopment', 'devops', 'security'] as const).map(topic => ({
          value: topic,
          label: t(`GitHubResources:${topic}`),
        })),
      },
    ]

    const filteredArticles = articles.filter(
      article => appliedTopics.length === 0 || article.topics.some(topic => appliedTopics.includes(topic)),
    )
    const pageCount = showEmptyState ? 0 : Math.ceil(filteredArticles.length / pageSize)
    const visibleArticles = filteredArticles.slice((currentPage - 1) * pageSize, currentPage * pageSize)

    const handleApplyFilters = (filters: ResourceFilterValues) => {
      setAppliedTopics(filters.topics)
      setCurrentPage(1)
      setResultsRevision(revision => revision + 1)
      setShowEmptyState(false)
    }

    const handleResetFilters = () => {
      handleApplyFilters({topics: []})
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
              <SubNav.Link key={item.href} href={item.href}>
                {item.label}
              </SubNav.Link>
            ))}
            <SubNav.Link href="https://github.com/resources/articles" aria-current="page">
              {t('GitHubResources:topics')}
              <SubNav.SubMenu aria-label={t('GitHubResources:topics')} className={styles.topicsMenu}>
                {menuTopicKeys.map(topic => (
                  <SubNav.Link key={topic} href={`https://github.com/resources/articles?topic=${topic}`}>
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
              <Hero.Eyebrow className={styles.heroEyebrow}>
                <Text as="p">
                  <span className={styles.documentIcon} style={iconAnimationStyle}>
                    <DocumentIcon
                      size={64}
                      aria-hidden="true"
                      className={animateIcon ? styles.documentGraphic : undefined}
                    />
                    {animateIcon && (
                      <svg aria-hidden="true" focusable="false" viewBox="0 0 96 96" className={styles.documentPaper}>
                        <g>
                          <path
                            d="M62 2L81 2C83.2091 2 85 3.7909 85 6L85 25"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="4"
                            strokeLinecap="round"
                          >
                            <animate
                              attributeName="d"
                              begin={`${iconAnimationDelay}ms`}
                              dur="0.8s"
                              fill="freeze"
                              calcMode="spline"
                              keyTimes="0;1"
                              keySplines="0.65 0 0.35 1"
                              values="M62 2L81 2C83.2091 2 85 3.7909 85 6L85 25;M62 2L62 21C62 23.2091 63.7909 25 66 25L85 25"
                            />
                          </path>
                          <path
                            d="M61.6863 2C63.808 2 65.8429 2.84285 67.3431 4.34315L75 12L82.6569 19.6569C84.1571 21.1571 85 23.192 85 25.3137"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="4"
                            strokeLinecap="round"
                          >
                            <animate
                              attributeName="visibility"
                              begin={`${iconAnimationDelay}ms`}
                              dur="0.8s"
                              fill="freeze"
                              calcMode="discrete"
                              keyTimes="0;0.5;1"
                              values="hidden;visible;visible"
                            />
                          </path>
                          <path
                            d="M62 2H15C12.7909 2 11 3.79086 11 6V90C11 92.2091 12.7909 94 15 94H81C83.2091 94 85 92.2091 85 90V25"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="4"
                            strokeLinecap="round"
                          />
                        </g>
                      </svg>
                    )}
                  </span>
                </Text>
              </Hero.Eyebrow>
              <Hero.Heading size="2">{t('heading')}</Hero.Heading>
              <Hero.Description size="200" className={styles.heroDescription}>
                {t('description')}
              </Hero.Description>
            </Hero>
          </Box>

          <Box borderBlockEndWidth="thin" borderColor="muted" borderStyle="solid">
            <div className={clsx(styles.container, styles.collection)}>
              <ResourceFilters
                groups={filterGroups}
                appliedFilters={{topics: appliedTopics}}
                initialDraftFilters={{topics: initialTopics}}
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
                      {filteredArticles.length
                        ? t('GitHubResources:resultsCount', {count: filteredArticles.length})
                        : t('GitHubResources:noResultsHeading')}
                    </span>
                  )}
                </div>
                {showEmptyState || visibleArticles.length === 0 ? (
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
                    {visibleArticles.map(article => (
                      <GridlineGroup.Item key={article.id} span={{xsmall: 12, medium: 6}}>
                        <Card
                          href={article.href}
                          fullWidth
                          variant="minimal"
                          ctaText={t('GitHubResources:readMore')}
                          className={styles.card}
                        >
                          <Card.Image src={article.image} alt="" aspectRatio="custom" />
                          <Card.Tokens>
                            <Token>{t(`GitHubResources:${article.tokenKey}`)}</Token>
                          </Card.Tokens>
                          <Card.Heading as="h2">{t(`${article.key}Heading`)}</Card.Heading>
                          <Card.Description>{t(`${article.key}Description`)}</Card.Description>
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
  ...Light,
  name: 'No results',
  args: {showNoResults: true},
}
