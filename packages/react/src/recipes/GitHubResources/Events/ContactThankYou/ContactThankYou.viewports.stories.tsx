import template, {Default} from './ContactThankYou.stories'

const meta = {
  ...template,
  title: 'Recipes/GitHub Resources/Events & Webinars/Contact thank you/Viewports',
  id: 'recipes-github-resources-contact-thank-you',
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
