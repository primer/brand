import React from 'react'
import type {Meta, StoryObj} from '@storybook/react'
import {BookIcon, CopilotIcon, ShieldCheckIcon} from '@primer/octicons-react'
import {useTranslation} from 'react-i18next'

import {GridlineGroup, GridlineGroupOuterBorders, type GridlineGroupProps} from '.'
import {Card} from '../Card'
import {Token} from '../Token'

const cards = [
  {
    icon: CopilotIcon,
    tokenKey: 'developer_docs',
    headingKey: 'github_copilot_practice',
    descriptionKey: 'copilot_practice_description',
    ctaTextKey: 'start',
  },
  {
    icon: ShieldCheckIcon,
    tokenKey: 'advisory',
    headingKey: 'github_advisory_database',
    descriptionKey: 'github_advisory_database_description',
    ctaTextKey: 'explore_database',
  },
  {
    icon: BookIcon,
    tokenKey: 'blog',
    headingKey: 'quick_start_guides',
    descriptionKey: 'quick_start_guides_description',
    ctaTextKey: 'read_the_quick_start_guide',
  },
] as const

type StoryArgs = GridlineGroupProps & {
  itemCount: number
  columns: 1 | 2 | 3 | 4
}

const meta = {
  title: 'Components/GridlineGroup',
  component: GridlineGroup as Meta<StoryArgs>['component'],
  args: {
    outerBorder: 'all',
    fullWidth: false,
    enableAnimation: false,
    initialAnimationDelay: 0,
    itemCount: 6,
    columns: 3,
  },
  argTypes: {
    outerBorder: {
      options: [...GridlineGroupOuterBorders],
      control: {type: 'radio'},
    },
    fullWidth: {
      control: {type: 'boolean'},
    },
    enableAnimation: {
      control: {type: 'boolean'},
    },
    initialAnimationDelay: {
      control: {type: 'number', min: 0, step: 100},
    },
    itemCount: {
      control: {type: 'range', min: 1, max: 12, step: 1},
    },
    columns: {
      description: 'Columns at the large breakpoint',
      options: [1, 2, 3, 4],
      control: {type: 'radio'},
    },
  },
} satisfies Meta<StoryArgs>

export default meta

type Story = StoryObj<StoryArgs>

export const Default: Story = {
  render: function DefaultExample() {
    const {t} = useTranslation('Card')

    return (
      <GridlineGroup>
        {cards.map(card => (
          <GridlineGroup.Item key={card.headingKey} span={{xsmall: 12, large: 4}}>
            <Card
              href="https://github.com/resources/articles"
              fullWidth
              ctaVariant="arrow"
              ctaText={t(card.ctaTextKey)}
            >
              <Card.Icon icon={card.icon} color="green" hasBackground />
              <Card.Tokens>
                <Token>{t(card.tokenKey)}</Token>
              </Card.Tokens>
              <Card.Heading>{t(card.headingKey)}</Card.Heading>
              <Card.Description>{t(card.descriptionKey)}</Card.Description>
            </Card>
          </GridlineGroup.Item>
        ))}
      </GridlineGroup>
    )
  },
}

export const Playground: Story = {
  render: function PlaygroundExample({itemCount, columns, ...args}) {
    const {t} = useTranslation('Card')
    const span = (12 / columns) as 12 | 6 | 4 | 3

    return (
      <GridlineGroup {...args} key={args.initialAnimationDelay}>
        {Array.from({length: itemCount}, (_, index) => {
          const card = cards[index % cards.length]

          return (
            <GridlineGroup.Item key={index} span={{xsmall: 12, large: span}}>
              <Card
                href="https://github.com/resources/articles"
                fullWidth
                ctaVariant="arrow"
                ctaText={t(card.ctaTextKey)}
              >
                <Card.Icon icon={card.icon} color="green" hasBackground />
                <Card.Heading>{t(card.headingKey)}</Card.Heading>
                <Card.Description>{t(card.descriptionKey)}</Card.Description>
              </Card>
            </GridlineGroup.Item>
          )
        })}
      </GridlineGroup>
    )
  },
}
