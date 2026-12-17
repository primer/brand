import type {StoryObj} from '@storybook/react'

import template, {WebinarHeroWithForm, WebinarNoHeroWithForm} from './WebinarWithForm.stories'

const meta = {
  ...template,
  title: 'Recipes/GitHub Resources/Events & Webinars/Webinar detail/Viewports',
  id: 'recipes-github-resources-events-and-webinars-detail',
}

export default meta
type Story = StoryObj<typeof meta>

export const NarrowWebinarHeroWithForm: Story = {
  ...WebinarHeroWithForm,
  name: 'Narrow with hero image',
  globals: {viewport: {value: 'mobile2', isRotated: false}},
}

export const NarrowWebinarNoHeroWithForm: Story = {
  ...WebinarNoHeroWithForm,
  name: 'Narrow with text-only hero',
  globals: {viewport: {value: 'mobile2', isRotated: false}},
}
