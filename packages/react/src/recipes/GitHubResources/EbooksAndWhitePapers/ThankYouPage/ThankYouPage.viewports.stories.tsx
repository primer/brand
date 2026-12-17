import template, {Light} from './ThankYouPage.stories'

const meta = {
  ...template,
  title: 'Recipes/GitHub Resources/Ebooks & Whitepapers/Download success/Viewports',
  id: 'recipes-github-resources-thank-you-page',
  render: Light.render,
}

export default meta
type Story = typeof Light

export const NarrowLight: Story = {
  name: 'Narrow',
  globals: {viewport: {value: 'mobile2', isRotated: false}},
}

export const Tablet: Story = {
  globals: {viewport: {value: 'ipad', isRotated: false}},
}
