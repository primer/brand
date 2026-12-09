import template, {Light} from './SeoCategoryIndex.stories'

const meta = {
  ...template,
  title: 'Recipes/GitHub Resources/SEO Topics & Articles/Category/Viewports',
  id: 'recipes-github-resources-seo-category-index',
  render: Light.render,
}

export default meta
type Story = typeof Light

export const NarrowLight: Story = {
  name: 'Narrow',
  globals: {viewport: {value: 'mobile2', isRotated: false}},
}

export const NarrowFiltersOpen: Story = {
  name: 'Narrow with filters open',
  args: {initiallyOpenFilters: true, initialTopics: ['ai']},
  globals: {viewport: {value: 'mobile2', isRotated: false}},
}

export const Tablet: Story = {
  globals: {viewport: {value: 'ipad', isRotated: false}},
}

export const TabletFiltersOpen: Story = {
  name: 'Tablet with filters open',
  args: {initiallyOpenFilters: true, initialTopics: ['ai']},
  globals: {viewport: {value: 'ipad', isRotated: false}},
}
