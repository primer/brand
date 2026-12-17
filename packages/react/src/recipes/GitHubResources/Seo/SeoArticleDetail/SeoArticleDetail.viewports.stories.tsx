import type {StoryObj} from '@storybook/react'

import template from './SeoArticleDetail.stories'

const meta = {
  ...template,
  title: 'Recipes/GitHub Resources/SEO Topics & Articles/Article detail/Viewports',
  id: 'recipes-github-resources-seo-article-detail',
}

export default meta
type Story = StoryObj<typeof meta>

export const NarrowHeroWithImage: Story = {
  name: 'Narrow with hero image',
  globals: {viewport: {value: 'mobile2', isRotated: false}},
}

export const NarrowHeroTextOnly: Story = {
  name: 'Narrow with text-only hero',
  args: {hasHero: false},
  globals: {viewport: {value: 'mobile2', isRotated: false}},
}

export const NarrowTocOpen: Story = {
  name: 'Narrow with contents open',
  args: {initiallyOpenToc: true},
  globals: {viewport: {value: 'mobile2', isRotated: false}},
}

export const TabletHeroWithImage: Story = {
  name: 'Tablet with hero image',
  globals: {viewport: {value: 'ipad', isRotated: false}},
}
