import type {Meta, StoryObj} from '@storybook/react'

import {ResourceDetailPage} from '../ResourceDetailPage/ResourceDetailPage'

const meta = {
  title: 'Recipes/GitHub Resources/Ebooks and White Papers/Detail/Whitepapers',
  component: ResourceDetailPage,
  args: {
    resourceType: 'whitepaper',
  },
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof ResourceDetailPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Narrow: Story = {
  globals: {
    viewport: {
      value: 'mobile2',
      isRotated: false,
    },
  },
}

export const Tablet: Story = {
  globals: {
    viewport: {
      value: 'ipad',
      isRotated: false,
    },
  },
}
