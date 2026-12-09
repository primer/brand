import template, {EventsAndWebinars} from './EventsCategoryIndex.stories'

const meta = {
  ...template,
  title: 'Recipes/GitHub Resources/Events & Webinars/Category/Viewports',
  id: 'recipes-github-resources-events-category-index',
  render: EventsAndWebinars.render,
}

export default meta
type Story = typeof EventsAndWebinars

export const EventsAndWebinarsNarrow: Story = {
  name: 'Narrow',
  globals: {viewport: {value: 'iphone14', isRotated: false}},
}

export const EventsAndWebinarsNarrowFiltersOpen: Story = {
  name: 'Narrow with filters open',
  args: {initiallyOpenFilters: true, initialDraftFilters: {formats: ['inPerson']}},
  globals: {viewport: {value: 'iphone14', isRotated: false}},
}

export const EventsAndWebinarsTablet: Story = {
  name: 'Tablet',
  globals: {viewport: {value: 'ipad', isRotated: false}},
}

export const EventsAndWebinarsTabletFiltersOpen: Story = {
  name: 'Tablet with filters open',
  args: {initiallyOpenFilters: true, initialDraftFilters: {formats: ['inPerson']}},
  globals: {viewport: {value: 'ipad', isRotated: false}},
}
