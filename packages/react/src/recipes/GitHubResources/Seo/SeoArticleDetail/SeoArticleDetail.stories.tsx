import type {Meta, StoryObj} from '@storybook/react'

import {SeoArticleDetail} from './SeoArticleDetail'

const meta = {
  title: 'Recipes/GitHub Resources/SEO Topics & Articles/Article detail',
  id: 'recipes-github-resources-seo-article-detail',
  component: SeoArticleDetail,
  args: {hasHero: true, initiallyOpenToc: false},
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof SeoArticleDetail>

export default meta
type Story = StoryObj<typeof meta>

export const HeroWithImage: Story = {
  name: 'With hero image',
}

export const HeroTextOnly: Story = {
  name: 'Text-only hero',
  args: {hasHero: false},
}
