import React, {useRef, useState} from 'react'
import type {Meta, StoryObj} from '@storybook/react'
import {INITIAL_VIEWPORTS} from 'storybook/viewport'
import {useTranslation} from 'react-i18next'
import {WikiGithubIcon} from '@primer/octovisuals-react'
import {clsx} from 'clsx'

import {Box, Card, GridlineGroup, Hero, Pagination, SubNav, Text, Token, type PaginationProps} from '../../../..'
import {ResourceFilters, type ResourceFilterValues} from '../../shared/Filters/ResourceFilters'
import {ResourceNoResults} from '../../shared/ResourceNoResults/ResourceNoResults'
import applicationModernization from '../../fixtures/application-modernization.png'
import aiAtScale from '../../fixtures/ai-at-scale.png'
import styles from './EbooksCategoryIndex.module.css'

type StoryArgs = {
  initiallyOpenFilters: boolean
  showNoResults?: boolean
}

const meta = {
  title: 'Recipes/GitHub Resources/Ebooks & Whitepapers/Category',
  id: 'recipes-github-resources-category-index',
  args: {initiallyOpenFilters: false},
  parameters: {
    layout: 'fullscreen',
    viewport: {viewports: INITIAL_VIEWPORTS},
  },
} satisfies Meta<StoryArgs>

export default meta
type Story = StoryObj<StoryArgs>

type Filters = {
  types: string[]
  categories: string[]
}

export const EbooksAndWhitepapers: Story = {
  name: 'Default',
  render: function EbooksCategoryIndex({initiallyOpenFilters, showNoResults = false}) {
    const {t} = useTranslation(['GitHubResources', 'SubNav'])
    const [appliedFilters, setAppliedFilters] = useState<Filters>({types: [], categories: []})
    const [currentPage, setCurrentPage] = useState(1)
    const [resultsRevision, setResultsRevision] = useState(0)
    const [showEmptyState, setShowEmptyState] = useState(showNoResults)
    const resultsRef = useRef<HTMLDivElement>(null)

    const pageSize = 12
    const categoryKeys = [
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
    const sampleResources = [
      {
        headingKey: 'modernizationHeading',
        type: 'whitepaper',
        categories: ['ai', 'cloud', 'softwareDevelopment'],
        href: 'https://github.com/resources/whitepapers',
        image: applicationModernization,
      },
      {
        headingKey: 'scaleHeading',
        type: 'ebook',
        categories: ['ai', 'enterprise', 'devops'],
        href: 'https://github.com/resources/whitepapers',
        image: aiAtScale,
      },
      {
        headingKey: 'astrazenecaHeading',
        type: 'whitepaper',
        categories: ['ai', 'advancedSecurity', 'security'],
        href: 'https://github.com/customer-stories/astrazeneca',
        image: applicationModernization,
      },
      {
        headingKey: 'cathayHeading',
        type: 'ebook',
        categories: ['ai', 'actions', 'innersource', 'openSource'],
        href: 'https://github.com/customer-stories/cathay-pacific',
        image: aiAtScale,
      },
    ]

    const resources = Array.from({length: 180}, (_, index) => ({
      ...sampleResources[index < 2 ? index : 2 + (index % 2)],
      id: index,
      isNew: index === 0,
    }))

    const filterGroups = [
      {
        key: 'types' as const,
        label: t('contentType'),
        options: [
          {value: 'ebook', label: t('ebooks')},
          {value: 'whitepaper', label: t('whitepapers')},
        ],
      },
      {
        key: 'categories' as const,
        label: t('category'),
        options: categoryKeys.map(value => ({value, label: t(value)})),
      },
    ]

    const navigation = [
      {label: t('businessInsights'), href: 'https://github.com/resources/insights'},
      {label: t('customerStories'), href: 'https://github.com/customer-stories'},
      {label: t('heading'), href: 'https://github.com/resources/whitepapers', current: true},
      {label: t('events'), href: 'https://github.com/resources/events'},
    ]

    const filteredResources = resources.filter(
      resource =>
        (appliedFilters.types.length === 0 || appliedFilters.types.includes(resource.type)) &&
        (appliedFilters.categories.length === 0 ||
          resource.categories.some(category => appliedFilters.categories.includes(category))),
    )
    const pageCount = showEmptyState ? 0 : Math.ceil(filteredResources.length / pageSize)
    const visibleResources = filteredResources.slice((currentPage - 1) * pageSize, currentPage * pageSize)

    const handleApplyFilters = (filters: ResourceFilterValues) => {
      setAppliedFilters({types: filters.types, categories: filters.categories})
      setCurrentPage(1)
      setResultsRevision(revision => revision + 1)
      setShowEmptyState(false)
    }

    const handleResetFilters = () => {
      handleApplyFilters({types: [], categories: []})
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
        page.type === 'PREV' ? t('previousPage') : page.type === 'NEXT' ? t('nextPage') : `${t('page')} ${number}`,
    })

    return (
      <Box className={styles.page} backgroundColor="default">
        <div className={styles.navigation}>
          <SubNav
            fullWidth
            className={styles.navigationInner}
            aria-label={t('navigation')}
            menuLabels={{
              menuLabel: t('SubNav:menu_label'),
              closeLabel: t('SubNav:close_label'),
              activeLabel: t('SubNav:active_label'),
              closeActiveLabel: t('SubNav:close_active_label'),
              overflowMenuLabel: t('SubNav:overflow_menu_label'),
            }}
          >
            <SubNav.Heading href="https://github.com/resources">{t('resources')}</SubNav.Heading>
            {navigation.map(item => (
              <SubNav.Link key={item.href} href={item.href} aria-current={item.current ? 'page' : undefined}>
                {item.label}
              </SubNav.Link>
            ))}
            <SubNav.Link href="https://github.com/resources/articles">
              {t('topics')}
              <SubNav.SubMenu aria-label={t('topics')} className={styles.topicsMenu}>
                {categoryKeys.map(category => (
                  <SubNav.Link key={category} href={`https://github.com/resources/articles/${category}`}>
                    {t(category)}
                  </SubNav.Link>
                ))}
              </SubNav.SubMenu>
            </SubNav.Link>
          </SubNav>
        </div>

        <main>
          <Box borderBlockEndWidth="thick" borderStyle="solid" className={styles.heroFrame}>
            <Hero enableAnimation={!showNoResults} variant="gridline" align="center" className={styles.hero}>
              <Hero.Eyebrow>
                <Text as="p" className={styles.heroEyebrow}>
                  <WikiGithubIcon
                    size={64}
                    aria-hidden="true"
                    className={showNoResults ? undefined : styles.wikiIcon}
                  />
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
                initiallyOpen={initiallyOpenFilters}
                labels={{
                  filters: t('filters'),
                  closeFilters: t('closeFilters'),
                  clearAll: t('clearAll'),
                  apply: t('apply'),
                }}
                onApply={handleApplyFilters}
              />
              <div ref={resultsRef} tabIndex={-1} role="region" aria-label={t('results')} className={styles.results}>
                <div role="status" className="visually-hidden">
                  {resultsRevision > 0 && (
                    <span key={resultsRevision}>
                      {filteredResources.length
                        ? t('resultsCount', {count: filteredResources.length})
                        : t('noResultsHeading')}
                    </span>
                  )}
                </div>
                {showEmptyState || visibleResources.length === 0 ? (
                  <ResourceNoResults
                    key={resultsRevision}
                    heading={t('noResultsHeading')}
                    description={t('noResultsDescription')}
                    resetLabel={t('resetFilters')}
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
                    {visibleResources.map(resource => (
                      <GridlineGroup.Item key={resource.id} span={{xsmall: 12, medium: 6}}>
                        <Card
                          href={resource.href}
                          fullWidth
                          variant="minimal"
                          ctaText={t('readMore')}
                          className={styles.card}
                        >
                          <Card.Image src={resource.image} alt="" aspectRatio="custom" />
                          <Card.Tokens>
                            <Token>{t(resource.type)}</Token>
                            {resource.isNew && <Token variant="outline">{t('new')}</Token>}
                          </Card.Tokens>
                          <Card.Heading as="h2">{t(resource.headingKey)}</Card.Heading>
                          <Card.Description>{t(`${resource.type}Description`)}</Card.Description>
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
                aria-label={t('pagination')}
                labels={{
                  prev: t('previous'),
                  next: t('next'),
                  prevAriaLabel: t('previousPage'),
                  nextAriaLabel: t('nextPage'),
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
  ...EbooksAndWhitepapers,
  name: 'No results',
  args: {showNoResults: true},
}
