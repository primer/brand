import template, {EbooksAndWhitepapers} from './EbooksCategoryIndex.stories'

const meta = {
  ...template,
  title: 'Recipes/GitHub Resources/Ebooks & Whitepapers/Category/Viewports',
  id: 'recipes-github-resources-category-index',
  render: EbooksAndWhitepapers.render,
}

export default meta
type Story = typeof EbooksAndWhitepapers

export const EbooksAndWhitepapersNarrow: Story = {
  name: 'Narrow',
  globals: {viewport: {value: 'iphone14', isRotated: false}},
}

export const EbooksAndWhitepapersNarrowFiltersOpen: Story = {
  name: 'Narrow with filters open',
  args: {initiallyOpenFilters: true},
  globals: {viewport: {value: 'iphone14', isRotated: false}},
}

export const EbooksAndWhitepapersTablet: Story = {
  name: 'Tablet',
  globals: {viewport: {value: 'ipad', isRotated: false}},
}

export const EbooksAndWhitepapersTabletFiltersOpen: Story = {
  name: 'Tablet with filters open',
  args: {initiallyOpenFilters: true},
  globals: {viewport: {value: 'ipad', isRotated: false}},
}
