import type {Meta, StoryObj} from '@storybook/react'

import {EventDetailPage} from '../EventDetailPage'

const meta = {
  title: 'Recipes/GitHub Resources/Events & Webinars/Webinar detail',
  id: 'recipes-github-resources-events-and-webinars-detail',
  component: EventDetailPage,
  args: {
    eventType: 'webinar',
    // Playwright can't fast-forward the label typing, so visual tests (NODE_ENV=test) render the final frame.
    enableAnimation: process.env.NODE_ENV !== 'test',
  },
  parameters: {layout: 'fullscreen'},
} satisfies Meta<typeof EventDetailPage>

export default meta
type Story = StoryObj<typeof meta>

export const WebinarHeroWithForm: Story = {
  name: 'With hero image',
  args: {hasHero: true},
}

export const WebinarNoHeroWithForm: Story = {
  name: 'Text-only hero',
}
