import type {Meta, StoryObj} from '@storybook/react'

import {ResourceDetailPage} from '../ResourceDetailPage/ResourceDetailPage'

const meta = {
  title: 'Recipes/GitHub Resources/Ebooks & Whitepapers/Ebook detail',
  id: 'recipes-github-resources-ebooks-and-white-papers-detail-ebooks',
  component: ResourceDetailPage,
  args: {
    resourceType: 'ebook',
    // Playwright can't fast-forward the label typing, so visual tests (NODE_ENV=test) render the final frame.
    enableAnimation: process.env.NODE_ENV !== 'test',
  },
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof ResourceDetailPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
