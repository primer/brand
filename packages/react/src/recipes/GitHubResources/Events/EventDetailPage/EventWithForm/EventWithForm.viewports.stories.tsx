import type {StoryObj} from '@storybook/react'

import template, {InPersonHeroWithForm, InPersonNoHeroWithForm} from './EventWithForm.stories'

const meta = {
  ...template,
  title: 'Recipes/GitHub Resources/Events & Webinars/Event detail/Viewports',
  id: 'recipes-github-resources-events-and-webinars-detail',
}

export default meta
type Story = StoryObj<typeof meta>

export const NarrowInPersonHeroWithForm: Story = {
  ...InPersonHeroWithForm,
  name: 'Narrow with hero image',
  globals: {viewport: {value: 'mobile2', isRotated: false}},
}

export const NarrowInPersonNoHeroWithForm: Story = {
  ...InPersonNoHeroWithForm,
  name: 'Narrow with text-only hero',
  globals: {viewport: {value: 'mobile2', isRotated: false}},
}

export const TabletInPersonHeroWithForm: Story = {
  ...InPersonHeroWithForm,
  name: 'Tablet with hero image',
  globals: {viewport: {value: 'ipad', isRotated: false}},
}
