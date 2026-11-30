import React from 'react'
import type {Meta, StoryObj} from '@storybook/react'
import {BookIcon, CopilotIcon, ShieldCheckIcon} from '@primer/octicons-react'
import {useTranslation} from 'react-i18next'

import {GridlineGroup} from '.'
import {Box} from '../Box'
import {Card} from '../Card'
import {Pillar} from '../Pillar'
import {Statistic} from '../Statistic'

const meta = {
  title: 'Components/GridlineGroup/Features',
  component: GridlineGroup,
} satisfies Meta<typeof GridlineGroup>

export default meta

type Story = StoryObj<typeof GridlineGroup>

const cards = [
  {icon: CopilotIcon, headingKey: 'github_copilot_practice', descriptionKey: 'copilot_practice_description'},
  {
    icon: ShieldCheckIcon,
    headingKey: 'github_advisory_database',
    descriptionKey: 'github_advisory_database_description',
  },
  {icon: BookIcon, headingKey: 'quick_start_guides', descriptionKey: 'quick_start_guides_description'},
] as const

export const StaggeredAnimation: Story = {
  render: function StaggeredAnimationExample() {
    const {t} = useTranslation('Card')

    return (
      <GridlineGroup enableAnimation>
        {[...cards, ...cards].map((card, index) => (
          <GridlineGroup.Item key={index} span={{xsmall: 12, medium: 6, large: 4}}>
            <Card
              href="https://github.com/resources/articles"
              fullWidth
              backgroundColor="none"
              ctaText={t('learn_more')}
            >
              <Card.Icon icon={card.icon} color="green" hasBackground />
              <Card.Heading>{t(card.headingKey)}</Card.Heading>
              <Card.Description>{t(card.descriptionKey)}</Card.Description>
            </Card>
          </GridlineGroup.Item>
        ))}
      </GridlineGroup>
    )
  },
}

export const WithPillars: Story = {
  name: 'With Pillars',
  render: function WithPillarsExample() {
    const {t} = useTranslation('Card')

    return (
      <GridlineGroup enableAnimation>
        {cards.map(card => (
          <GridlineGroup.Item key={card.headingKey} span={{xsmall: 12, medium: 6, large: 4}}>
            <Box padding="normal">
              <Pillar fullWidth>
                <Pillar.Icon icon={card.icon} />
                <Pillar.Heading>{t(card.headingKey)}</Pillar.Heading>
                <Pillar.Description>{t(card.descriptionKey)}</Pillar.Description>
              </Pillar>
            </Box>
          </GridlineGroup.Item>
        ))}
      </GridlineGroup>
    )
  },
}

export const WithStatistics: Story = {
  name: 'With Statistics',
  render: function WithStatisticsExample() {
    const {t} = useTranslation('Prose')

    return (
      <GridlineGroup enableAnimation>
        <GridlineGroup.Item span={{xsmall: 12, medium: 6, large: 4}}>
          <Statistic padding="normal">
            <Statistic.Heading>100M+</Statistic.Heading>
            <Statistic.Description>{t('developers')}</Statistic.Description>
          </Statistic>
        </GridlineGroup.Item>
        <GridlineGroup.Item span={{xsmall: 12, medium: 6, large: 4}}>
          <Statistic padding="normal">
            <Statistic.Heading>90%</Statistic.Heading>
            <Statistic.Description>{t('code_coverage')}</Statistic.Description>
          </Statistic>
        </GridlineGroup.Item>
        <GridlineGroup.Item span={{xsmall: 12, medium: 6, large: 4}}>
          <Statistic padding="normal">
            <Statistic.Heading>3.5K+</Statistic.Heading>
            <Statistic.Description>{t('security_alerts')}</Statistic.Description>
          </Statistic>
        </GridlineGroup.Item>
      </GridlineGroup>
    )
  },
}

export const OuterBorderInline: Story = {
  name: 'Outer border (inline)',
  render: function OuterBorderInlineExample() {
    const {t} = useTranslation('Card')

    return (
      <GridlineGroup outerBorder="inline">
        {cards.map(card => (
          <GridlineGroup.Item key={card.headingKey} span={{xsmall: 12, large: 4}}>
            <Card
              href="https://github.com/resources/articles"
              fullWidth
              backgroundColor="none"
              ctaText={t('learn_more')}
            >
              <Card.Icon icon={card.icon} color="green" hasBackground />
              <Card.Heading>{t(card.headingKey)}</Card.Heading>
              <Card.Description>{t(card.descriptionKey)}</Card.Description>
            </Card>
          </GridlineGroup.Item>
        ))}
      </GridlineGroup>
    )
  },
}

export const OuterBorderBlock: Story = {
  name: 'Outer border (block)',
  render: function OuterBorderBlockExample() {
    const {t} = useTranslation('Card')

    return (
      <GridlineGroup outerBorder="block">
        {cards.map(card => (
          <GridlineGroup.Item key={card.headingKey} span={{xsmall: 12, large: 4}}>
            <Card
              href="https://github.com/resources/articles"
              fullWidth
              backgroundColor="none"
              ctaText={t('learn_more')}
            >
              <Card.Icon icon={card.icon} color="green" hasBackground />
              <Card.Heading>{t(card.headingKey)}</Card.Heading>
              <Card.Description>{t(card.descriptionKey)}</Card.Description>
            </Card>
          </GridlineGroup.Item>
        ))}
      </GridlineGroup>
    )
  },
}

export const OuterBorderNone: Story = {
  name: 'Outer border (none)',
  render: function OuterBorderNoneExample() {
    const {t} = useTranslation('Card')

    return (
      <GridlineGroup outerBorder="none">
        {cards.map(card => (
          <GridlineGroup.Item key={card.headingKey} span={{xsmall: 12, large: 4}}>
            <Card
              href="https://github.com/resources/articles"
              fullWidth
              backgroundColor="none"
              ctaText={t('learn_more')}
            >
              <Card.Icon icon={card.icon} color="green" hasBackground />
              <Card.Heading>{t(card.headingKey)}</Card.Heading>
              <Card.Description>{t(card.descriptionKey)}</Card.Description>
            </Card>
          </GridlineGroup.Item>
        ))}
      </GridlineGroup>
    )
  },
}

export const MixedSpans: Story = {
  name: 'Mixed spans',
  render: function MixedSpansExample() {
    const {t} = useTranslation('Card')

    return (
      <GridlineGroup>
        <GridlineGroup.Item span={{xsmall: 12, large: 8}}>
          <Card href="https://github.com/resources/articles" fullWidth backgroundColor="none" ctaText={t('learn_more')}>
            <Card.Icon icon={CopilotIcon} color="green" hasBackground />
            <Card.Heading>{t('github_copilot_practice')}</Card.Heading>
            <Card.Description>{t('copilot_practice_description')}</Card.Description>
          </Card>
        </GridlineGroup.Item>
        <GridlineGroup.Item span={{xsmall: 12, large: 4}}>
          <Card href="https://github.com/resources/articles" fullWidth backgroundColor="none" ctaText={t('learn_more')}>
            <Card.Icon icon={ShieldCheckIcon} color="green" hasBackground />
            <Card.Heading>{t('github_advisory_database')}</Card.Heading>
            <Card.Description>{t('github_advisory_database_description')}</Card.Description>
          </Card>
        </GridlineGroup.Item>
        <GridlineGroup.Item span={{xsmall: 12, large: 4}}>
          <Card href="https://github.com/resources/articles" fullWidth backgroundColor="none" ctaText={t('learn_more')}>
            <Card.Icon icon={BookIcon} color="green" hasBackground />
            <Card.Heading>{t('quick_start_guides')}</Card.Heading>
            <Card.Description>{t('quick_start_guides_description')}</Card.Description>
          </Card>
        </GridlineGroup.Item>
        <GridlineGroup.Item span={{xsmall: 12, large: 8}}>
          <Card href="https://github.com/resources/articles" fullWidth backgroundColor="none" ctaText={t('learn_more')}>
            <Card.Icon icon={CopilotIcon} color="green" hasBackground />
            <Card.Heading>{t('connect_your_ai_tools')}</Card.Heading>
            <Card.Description>{t('connect_your_ai_tools_description')}</Card.Description>
          </Card>
        </GridlineGroup.Item>
      </GridlineGroup>
    )
  },
}

export const IncompleteRow: Story = {
  name: 'Incomplete row',
  render: function IncompleteRowExample() {
    const {t} = useTranslation('Card')

    return (
      <GridlineGroup>
        {[...cards, ...cards.slice(0, 2)].map((card, index) => (
          <GridlineGroup.Item key={index} span={{xsmall: 12, medium: 6, large: 4}}>
            <Card
              href="https://github.com/resources/articles"
              fullWidth
              backgroundColor="none"
              ctaText={t('learn_more')}
            >
              <Card.Icon icon={card.icon} color="green" hasBackground />
              <Card.Heading>{t(card.headingKey)}</Card.Heading>
              <Card.Description>{t(card.descriptionKey)}</Card.Description>
            </Card>
          </GridlineGroup.Item>
        ))}
      </GridlineGroup>
    )
  },
}

export const IncompleteRowTablet: Story = {
  name: 'Incomplete row (tablet)',
  globals: {
    viewport: {value: 'ipad'},
  },
  render: function IncompleteRowTabletExample() {
    const {t} = useTranslation('Card')

    return (
      <GridlineGroup>
        {[...cards, ...cards.slice(0, 2)].map((card, index) => (
          <GridlineGroup.Item key={index} span={{xsmall: 12, medium: 6, large: 4}}>
            <Card
              href="https://github.com/resources/articles"
              fullWidth
              backgroundColor="none"
              ctaText={t('learn_more')}
            >
              <Card.Icon icon={card.icon} color="green" hasBackground />
              <Card.Heading>{t(card.headingKey)}</Card.Heading>
              <Card.Description>{t(card.descriptionKey)}</Card.Description>
            </Card>
          </GridlineGroup.Item>
        ))}
      </GridlineGroup>
    )
  },
}

export const Narrow: Story = {
  globals: {
    viewport: {value: 'iphonexr'},
  },
  render: function NarrowExample() {
    const {t} = useTranslation('Card')

    return (
      <GridlineGroup>
        {cards.map(card => (
          <GridlineGroup.Item key={card.headingKey} span={{xsmall: 12, large: 4}}>
            <Card href="https://github.com/resources/articles" fullWidth ctaVariant="arrow" ctaText={t('learn_more')}>
              <Card.Icon icon={card.icon} color="green" hasBackground />
              <Card.Heading>{t(card.headingKey)}</Card.Heading>
              <Card.Description>{t(card.descriptionKey)}</Card.Description>
            </Card>
          </GridlineGroup.Item>
        ))}
      </GridlineGroup>
    )
  },
}
