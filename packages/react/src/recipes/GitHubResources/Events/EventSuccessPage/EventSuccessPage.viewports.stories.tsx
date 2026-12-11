import template, {Default} from './EventSuccessPage.stories'

const meta = {
  ...template,
  title: 'Recipes/GitHub Resources/Events & Webinars/Registration success/Viewports',
  id: 'recipes-github-resources-event-success-page',
  render: Default.render,
}

export default meta
type Story = typeof Default

export const NarrowDefault: Story = {
  name: 'Narrow',
  globals: {viewport: {value: 'mobile2', isRotated: false}},
}

export const Tablet: Story = {
  globals: {viewport: {value: 'ipad', isRotated: false}},
}
