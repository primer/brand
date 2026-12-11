import type {StoryObj} from '@storybook/react'

import template from './EbookDetailPage.stories'

const meta = {
  ...template,
  title: 'Recipes/GitHub Resources/Ebooks & Whitepapers/Ebook detail/Viewports',
  id: 'recipes-github-resources-ebooks-and-white-papers-detail-ebooks',
}

export default meta
type Story = StoryObj<typeof meta>

export const Narrow: Story = {
  globals: {viewport: {value: 'mobile2', isRotated: false}},
}

export const Tablet: Story = {
  globals: {viewport: {value: 'ipad', isRotated: false}},
}
