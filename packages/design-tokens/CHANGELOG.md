# @primer/brand-primitives

## 0.83.1

### Patch Changes

- [#1550](https://github.com/primer/brand/pull/1550) [`18d81c8`](https://github.com/primer/brand/commit/18d81c83875b50eff67fbe864f6345a76b01a6c6) Thanks [@rezrah](https://github.com/rezrah)! - Added `--brand-Card-focus-borderRadius` and `--brand-Card-minimal-focus-offset` tokens to customize the `Card` focus outline. Cards inside `GridlineGroup` now show square focus outlines that align with the gridlines.

- [#1556](https://github.com/primer/brand/pull/1556) [`d00ead5`](https://github.com/primer/brand/commit/d00ead5b08f6c54c9f47df8a4b1059f8bbfa9ff4) Thanks [@rezrah](https://github.com/rezrah)! - Updated form control states in `TextInput`, `Select` and `Textarea` to match the latest designs.

  - Default borders now use `--brand-color-border-default` in light mode. Dark mode uses `gray-3`, which meets 3:1 contrast against the control and surrounding canvas.
  - Added a hover border colour, using the new `--brand-control-color-border-hover` token.
  - Added a subtle error background, using the new `--brand-control-color-canvas-error` token.
  - Updated the disabled border, background and text colours. The text colour changes in dark mode only.
  - Fixed `TextInput` and `Textarea` ignoring `--brand-control-color-border-disabled`.
  - Fixed a gap between the border and the background at the corners of `TextInput`, `Textarea` and `Select`, visible when the control has a tinted background.

## 0.83.0

### Minor Changes

- [#1538](https://github.com/primer/brand/pull/1538) [`9bf6b7b`](https://github.com/primer/brand/commit/9bf6b7b0111c32fae04cc7975673288af4267e3a) Thanks [@rezrah](https://github.com/rezrah)! - Updated `AnchorNav` visual design and improved support for longer content.

  Additional changes:

  - Links are now centered and use a green underline that slides to the active section.
  - `AnchorNav` always has a solid background and no longer shows a shadow when stuck.
  - `AnchorNav` now spans the full page like `SubNav`.
  - Supports up to nine `AnchorNav.Link` components.
  - On narrow viewports, `AnchorNav.Action` stays beside the menu button and moves into the open menu only when it doesn't fit.
  - `AnchorNav.Action` always uses the small button size.
  - Added a `brand-AnchorNav-height` design token.
  - New `menuLabels` prop to localize the generated labels, including the navigation landmark name. `AnchorNavMenuLabels` is exported from `@primer/react-brand`.
  - Fixed `AnchorNav` not becoming sticky when it starts at the very top of the page.

  ```jsx
  <AnchorNav
    menuLabels={{
      activeLabel: 'Menú de navegación de anclaje. Seleccionado actualmente:',
      navigationLabel: 'Navegación de anclaje',
      overflowMenuLabel: 'Más',
    }}
  >
    <AnchorNav.Link href="#overview">Descripción general</AnchorNav.Link>
    <AnchorNav.Link href="#pricing">Precios</AnchorNav.Link>
    <AnchorNav.Action href="#">Registrarse</AnchorNav.Action>
  </AnchorNav>
  ```

  ⚠️ This is a visual and API breaking change. Please manually verify the following updates on your pages.

  - Removed `AnchorNav.SecondaryAction`. Only the first `AnchorNav.Action` is now rendered.
  - Removed the `alignment` and `isActive` props. The active link is now set automatically as sections scroll into view.
  - Removed `enableDefaultBgColor` from `AnchorNav`. A default background color is always applied.
  - Removed `size` from `AnchorNav.Action`. `small` is the new default.

- [#1545](https://github.com/primer/brand/pull/1545) [`5635923`](https://github.com/primer/brand/commit/563592329f8479afe9693242aae7f25e8dcc1c5f) Thanks [@rezrah](https://github.com/rezrah)! - Added a new `GridlineGroup` component, which separates items in a grid with continuous lines and a hover effect.

  ```jsx
  <GridlineGroup>
    <GridlineGroup.Item span={{xsmall: 12, large: 4}}>
      <Card href="/">...</Card>
    </GridlineGroup.Item>
  </GridlineGroup>
  ```

  See the [documentation](https://primer.style/brand/components/GridlineGroup) for usage examples.

- [#1545](https://github.com/primer/brand/pull/1545) [`5635923`](https://github.com/primer/brand/commit/563592329f8479afe9693242aae7f25e8dcc1c5f) Thanks [@rezrah](https://github.com/rezrah)! - Replaced the breakpoint-named `Hero` padding tokens with one responsive token, and added a token for `Hero.Eyebrow` spacing.

  ```diff
   .customHero {
  -  --brand-Hero-narrow-padding: 48px 0;
  -  --brand-Hero-regular-padding: 64px 0;
  +  --brand-Hero-padding: 48px 0;
  +}
  +
  +@media (min-width: 34rem) {
  +  .customHero {
  +    --brand-Hero-padding: 64px 0;
  +  }
  }
  ```

- [#1543](https://github.com/primer/brand/pull/1543) [`cc24769`](https://github.com/primer/brand/commit/cc24769d68040ffbf4992b81e7870c6ec949449c) Thanks [@rezrah](https://github.com/rezrah)! - - Visual refresh to `Prose`. Applies broad design changes from typography and spacing to code blocks, images and tables. Existing props and supported HTML elements remain unchanged.

  - ⚠️ Breaking change: Editorial width now defaults to `62ch` and uses `--brand-Prose-editorial-lineLength` instead of `--brand-Prose-lineLength`, which still controls the default variant.

  - ⚠️ Breaking change: Removed `--brand-Prose-code-bgColor` and `--brand-Prose-unorderedList-imageUrl`. Code backgrounds use `--brand-color-canvas-subtle` and Lists now use disc markers.

  - `--brand-Prose-blockquote-spacing` still controls default blockquotes, but not editorial blockquotes.

### Patch Changes

- [#1544](https://github.com/primer/brand/pull/1544) [`a35e386`](https://github.com/primer/brand/commit/a35e386aae25ab354d36138cca891f43768dd10c) Thanks [@danielguillan](https://github.com/danielguillan)! - Updated `FeatureComparisonTable`:

  - Feature row descriptions are now collapsed by default. Select a feature name or its info icon to show its description.
  - Feature row names now use the default text color.
  - Added controls to expand or collapse all feature groups and row descriptions. Use the `labels` prop to localize their text and the feature column heading.

- [#1548](https://github.com/primer/brand/pull/1548) [`0ac4d18`](https://github.com/primer/brand/commit/0ac4d184cf693a4cf29f8453cc06deb1cf798404) Thanks [@rezrah](https://github.com/rezrah)! - Updated the dark mode `--brand-color-danger-subtle` value (and its `--brand-color-error-subtle` alias) to use `--base-color-scale-red-9`. This improves contrast for danger-based foreground text.

- [#1538](https://github.com/primer/brand/pull/1538) [`9bf6b7b`](https://github.com/primer/brand/commit/9bf6b7b0111c32fae04cc7975673288af4267e3a) Thanks [@rezrah](https://github.com/rezrah)! - Updated the active underline in the `Tabs` underline variant to green to match changes in `AnchorNav`.

## 0.82.0

### Minor Changes

- [#1539](https://github.com/primer/brand/pull/1539) [`29c1281`](https://github.com/primer/brand/commit/29c1281857977c09bd69158cac1c3c0ac47164c0) Thanks [@danielguillan](https://github.com/danielguillan)! - Add mode-aware JSON exports for colors, dimensions, and responsive typography.

### Patch Changes

- [#1539](https://github.com/primer/brand/pull/1539) [`29c1281`](https://github.com/primer/brand/commit/29c1281857977c09bd69158cac1c3c0ac47164c0) Thanks [@danielguillan](https://github.com/danielguillan)! - Fix malformed IDE border color and SubNav shadow values.

## 0.81.1

### Patch Changes

- [#1521](https://github.com/primer/brand/pull/1521) [`0332ac7`](https://github.com/primer/brand/commit/0332ac7164ab13defa66414bc907d57a5fdb889a) Thanks [@janmaarten-a11y](https://github.com/janmaarten-a11y)! - Improve `ToggleSwitch` state clarity with optional On/Off labels and stronger border and thumb contrast.

## 0.81.0

### Patch Changes

- [#1523](https://github.com/primer/brand/pull/1523) [`030dbfe`](https://github.com/primer/brand/commit/030dbfef74af964f2c122fc4aa04ac4daf53dfb4) Thanks [@rezrah](https://github.com/rezrah)! - Updates to `Testimonial` component:

  - Adds `Testimonial.testIds`
  - Refines TypeScript ref types for the root, quote, and name.
  - Forwards avatar refs to the image and link refs to the anchor.
  - Forwards HTML attributes, styles, and event handlers from `Testimonial.Quote` and `Testimonial.Name`.
  - Supports SVG logo children alongside image logos.
  - `Testimonial.Link` refs now use `HTMLAnchorElement` instead of `HTMLElement`
  - Localizes Storybook example text and accessible labels while preserving custom Playground text.
  - Adds responsive tokens for custom expressive typography and layout values without changing the design.

## 0.80.1

### Patch Changes

- [#1514](https://github.com/primer/brand/pull/1514) [`741a759`](https://github.com/primer/brand/commit/741a7593761d277fcee31efd9c14f75c4e709cff) Thanks [@rezrah](https://github.com/rezrah)! - Updated `IconButton` sizing and icon colors.

  - `size` now supports arbitrary `number` values for granular control. Icon sizes scale automatically with the size of the button.

  ```jsx
  <IconButton icon={SearchIcon} aria-label="Search" size={80} />
  ```

  - `secondary`, `subtle`, and `invisible` variants now use muted icon colors by default for a softer visual appearance.

    You can customize the color or revert to the previous color by overriding the new, dedicated CSS variables:

  ```jsx
  <IconButton
    icon={SearchIcon}
    aria-label="Search"
    variant="secondary"
    style={{'--brand-IconButton-secondary-fgColor': 'var(--brand-color-text-default)'}}
  />
  ```

  🔗 [See `IconButton` documentation for more usage examples](https://primer.style/brand/components/IconButton/react)

## 0.80.0

### Minor Changes

- [#1497](https://github.com/primer/brand/pull/1497) [`7ea7779`](https://github.com/primer/brand/commit/7ea777930c4311c024bea467dc98a17cec07db6d) Thanks [@rezrah](https://github.com/rezrah)! - Updates to `IconButton`.

  - Added support for custom SVG elements.
  - **Breaking change:** Renamed CSS variables to reflect newer naming conventions.

  Update any custom token overrides if you previously relied on these tokens.

  ```diff
  - --brand-IconButton-loadingIndicator-animationDuration-default
  - --brand-IconButton-loadingIndicator-animationDuration-reducedMotion
  + --brand-IconButton-spinner-animationDuration-default
  + --brand-IconButton-spinner-animationDuration-reducedMotion
  ```

- [#1497](https://github.com/primer/brand/pull/1497) [`7ea7779`](https://github.com/primer/brand/commit/7ea777930c4311c024bea467dc98a17cec07db6d) Thanks [@rezrah](https://github.com/rezrah)! - Added `Spinner` for indeterminate loading states.

  ```jsx
  <Spinner accessibleLabel="Loading notification settings" />
  ```

  🔗 [See `Spinner` documentation for more usage examples](https://primer.style/brand/components/Spinner)

- [#1497](https://github.com/primer/brand/pull/1497) [`7ea7779`](https://github.com/primer/brand/commit/7ea777930c4311c024bea467dc98a17cec07db6d) Thanks [@rezrah](https://github.com/rezrah)! - Added `ToggleSwitch` for settings that need to take effect immediately.

  ```jsx
  <FormControl>
    <FormControl.Label>Enable notifications</FormControl.Label>
    <ToggleSwitch />
  </FormControl>
  ```

  🔗 [See `ToggleSwitch` documentation for more usage examples](https://primer.style/brand/forms/ToggleSwitch)

- [#1504](https://github.com/primer/brand/pull/1504) [`066019e`](https://github.com/primer/brand/commit/066019e8cd6cbceb0f5ad51f91ed080c7ab59d5e) Thanks [@rezrah](https://github.com/rezrah)! - Added `TestimonialGroup` for automatically presenting multiple testimonials in a carousel.

  ```jsx
  <TestimonialGroup>
    /* Testimonial 1 */
    <Testimonial>
      <Testimonial.Quote>Our team spends more time solving problems and less time switching tools.</Testimonial.Quote>
      <Testimonial.Name>Mona</Testimonial.Name>
    </Testimonial>
    /* Testimonial 2 */
    <Testimonial>
      <Testimonial.Quote>
        Shared workflows help us review changes earlier and release with greater confidence.
      </Testimonial.Quote>
      <Testimonial.Name>Hubot</Testimonial.Name>
    </Testimonial>
  </TestimonialGroup>
  ```

  [See `TestimonialGroup` documentation for more usage examples](https://primer.style/brand/components/TestimonialGroup/)

- [#1504](https://github.com/primer/brand/pull/1504) [`066019e`](https://github.com/primer/brand/commit/066019e8cd6cbceb0f5ad51f91ed080c7ab59d5e) Thanks [@rezrah](https://github.com/rezrah)! - Added `CarouselPagination` for controlled and compact carousel navigation component.

  ```jsx
  <CarouselPagination
    aria-label="Choose featured story"
    itemCount={5}
    activeIndex={activeIndex}
    onChange={setActiveIndex}
  />
  ```

  [See the `CarouselPagination` documentation for more usage examples](https://primer.style/brand/components/CarouselPagination/)

- [#1504](https://github.com/primer/brand/pull/1504) [`066019e`](https://github.com/primer/brand/commit/066019e8cd6cbceb0f5ad51f91ed080c7ab59d5e) Thanks [@rezrah](https://github.com/rezrah)! - Removed gradient quote-mark colors from `Testimonial`.

  - Please replace `blue-purple`, `green-blue`, `pink-blue`, `purple-red`, and `red-orange` with a solid `quoteMarkColor`, or omit the prop to use green.
  - Retired values will fall back to solid green.

### Patch Changes

- [#1504](https://github.com/primer/brand/pull/1504) [`066019e`](https://github.com/primer/brand/commit/066019e8cd6cbceb0f5ad51f91ed080c7ab59d5e) Thanks [@rezrah](https://github.com/rezrah)! - Updated mobile `Tabs` with compact carousel controls, improved keyboard focus, and customizable accessible labels.

  ```jsx
  <Tabs
    aria-label="Features"
    internalAccessibleLabels={{
      controlsPrev: 'Previous tab',
      controlsNext: 'Next tab',
      controlsNavigation: 'Tab navigation',
      controlsIndicator: 'Go to tab {current}',
    }}
  >
    {/* Tabs.Item and Tabs.Panel children */}
  </Tabs>
  ```

- [#1507](https://github.com/primer/brand/pull/1507) [`6df49ae`](https://github.com/primer/brand/commit/6df49ae56da76b5ada3dbb37d9a0285ddbdf3504) Thanks [@rezrah](https://github.com/rezrah)! - Improved `auto` support in `ThemeProvider`

  System preferences now render before hydration in SSR contexts.

  - ⚠️ `ThemeProvider` with `colorMode="auto"` now passes through `data-color-mode="auto"` instead of resolving to `light` or `dark`.
    Use `colorMode` from `useTheme()` for the resolved value.

  - Adds `originalColorMode` to `useTheme` return value to preserve the original mode when forwarding themes.

## 0.79.0

### Patch Changes

- [#1484](https://github.com/primer/brand/pull/1484) [`c5b186e`](https://github.com/primer/brand/commit/c5b186e238cb0e71adfdbb739b7cabc6513005eb) Thanks [@danielguillan](https://github.com/danielguillan)! - Added the new `FeatureComparisonTable` component for comparing two to four pricing plans with plan summaries, actions, and grouped feature availability.

  ```js
  import {FeatureComparisonTable} from '@primer/react-brand'
  ```

  ```jsx
  <FeatureComparisonTable>
    <FeatureComparisonTable.Heading>Compare plans</FeatureComparisonTable.Heading>
    <FeatureComparisonTable.Item>
      <FeatureComparisonTable.ItemHeading>Free</FeatureComparisonTable.ItemHeading>
    </FeatureComparisonTable.Item>
    <FeatureComparisonTable.Item>
      <FeatureComparisonTable.ItemHeading>Team</FeatureComparisonTable.ItemHeading>
    </FeatureComparisonTable.Item>
    <FeatureComparisonTable.Group>
      <FeatureComparisonTable.GroupHeading>Collaboration</FeatureComparisonTable.GroupHeading>
      <FeatureComparisonTable.Row>
        <FeatureComparisonTable.RowHeading>Private repositories</FeatureComparisonTable.RowHeading>
        <FeatureComparisonTable.Cell variant="included" />
        <FeatureComparisonTable.Cell variant="included" />
      </FeatureComparisonTable.Row>
    </FeatureComparisonTable.Group>
  </FeatureComparisonTable>
  ```

  :link: [See `FeatureComparisonTable` documentation for more usage examples](https://primer.style/brand/components/FeatureComparisonTable)

  Added the new `FeatureComparisonTable` component design tokens.

  - `--brand-FeatureComparisonTable-default-featureColumnWidth`
  - `--brand-FeatureComparisonTable-fourItems-featureColumnWidth`
  - `--brand-FeatureComparisonTable-label-accentColor`
  - `--brand-FeatureComparisonTable-highlightedColumn-bgColor`
  - `--brand-FeatureComparisonTable-includedIndicator-fgColor`
  - `--brand-FeatureComparisonTable-includedIndicator-bgColor`
  - `--brand-FeatureComparisonTable-unlimitedIndicator-fgColor`
  - `--brand-FeatureComparisonTable-unlimitedIndicator-bgColor`
  - `--brand-FeatureComparisonTable-refreshIndicator-fgColor`
  - `--brand-FeatureComparisonTable-refreshIndicator-bgColor`
  - `--brand-FeatureComparisonTable-rowHighlight-bgColor`

## 0.78.0

### Minor Changes

- [#1489](https://github.com/primer/brand/pull/1489) [`2dd5b79`](https://github.com/primer/brand/commit/2dd5b791394d59ca56bfda56b8c19c0ab7118e3b) Thanks [@rezrah](https://github.com/rezrah)! - Added `IconButton` for compact, accessible icon-only actions.

  ```jsx
  <IconButton icon={TrashIcon} aria-label="Delete item" variant="danger" />
  ```

  🔗 [See `IconButton` documentation for more usage examples](https://primer.style/brand/components/IconButton/react)

- [#1489](https://github.com/primer/brand/pull/1489) [`2dd5b79`](https://github.com/primer/brand/commit/2dd5b791394d59ca56bfda56b8c19c0ab7118e3b) Thanks [@rezrah](https://github.com/rezrah)! - Added icon-only options `ActionMenu`.

  These new options use the new `IconButton` component internally.

  ```jsx
  <ActionMenu mode="split-button">
    <ActionMenu.IconButton as="a" href="#repository" icon={MarkGithubIcon} aria-label="Open repository" />
    <ActionMenu.Overlay aria-label="Repository actions">
      <ActionMenu.Item as="a" href="#issues">
        Issues
      </ActionMenu.Item>
    </ActionMenu.Overlay>
  </ActionMenu>
  ```

  🔗 [See `ActionMenu` documentation for more usage examples](https://primer.style/brand/components/ActionMenu#icon-button-trigger)

### Patch Changes

- [#1490](https://github.com/primer/brand/pull/1490) [`184bd2f`](https://github.com/primer/brand/commit/184bd2f645a0da2d8dd86af949d0adbea8e9d811) Thanks [@danielguillan](https://github.com/danielguillan)! - Updates to `SubdomainNavBar`:

  - Fixed narrow-menu dismissal, responsive layout, component-specific accent border token, title spacing, and link attribute forwarding.
  - Cleaned up obsolete styles

## 0.77.0

### Patch Changes

- [#1477](https://github.com/primer/brand/pull/1477) [`d1a6689`](https://github.com/primer/brand/commit/d1a668949663927a16c158a11ddf7b3355d73bc1) Thanks [@danielguillan](https://github.com/danielguillan)! - Add a `gridline` variant to the `Section` component and a design token for customizing its inline padding.

## 0.76.0

## 0.75.1

## 0.75.0

### Patch Changes

- [#1453](https://github.com/primer/brand/pull/1453) [`4dea1ea`](https://github.com/primer/brand/commit/4dea1ea49c3da5ff7cd82dd7ff96310af76a57b8) Thanks [@rezrah](https://github.com/rezrah)! - Updated `TextCursorAnimation` to use the new typing animation and phased cursor colors.

  Animated text types once by default. Pass `initialText` to transition between two messages with a type, delete, and retype sequence:

  ```jsx
  <TextCursorAnimation animate initialText="Your AI assistant">
    Your AI accelerator
  </TextCursorAnimation>
  ```

  ⚠️ `--brand-TextCursorAnimation-reveal-progress` and `--brand-TextCursorAnimation-cursor-progress` design tokens are no longer used.

  New tokens:

  - `--brand-TextCursorAnimation-cursor-animationDuration`
  - `--brand-TextCursorAnimation-cursor-deleteColor`
  - `--brand-TextCursorAnimation-cursor-finalColor`
  - `--brand-TextCursorAnimation-cursor-color`

- [#1402](https://github.com/primer/brand/pull/1402) [`c676903`](https://github.com/primer/brand/commit/c676903974876b8e1c817404b823b29059505114) Thanks [@danielguillan](https://github.com/danielguillan)! - Updated `SubdomainNavBar` with a gridline visual design, content slots, search APIs, and responsive navigation behavior.

  - **Migration note:** The opinionated gridline design changes the component's default appearance. After upgrading, manually inspect affected sites, especially existing subdomain sites. If adjustments are needed, override the `--brand-SubdomainNavBar-*` custom properties through the root `className` or `style` props.
  - Added `leadingComponent` and `trailingComponent` props for rendering custom content around the navigation links and actions.

  - Added a responsive input-style search trigger that collapses to an icon-only button on smaller viewports, custom placeholder and shortcut labels, opt-in keyboard shortcuts, grouped results, and a `labels` prop for localizing visible and accessible search text. Pass `keyboardShortcut`, such as `keyboardShortcut="/"`, to enable a global shortcut.
  - Added a `menuLabels` prop for localizing the narrow and desktop overflow menu controls.
  - The `SubdomainNavBar` ref now exposes `openSearch()` and `closeSearch()` methods.
  - Improved desktop overflow handling. Overflowed links are removed from keyboard and assistive technology navigation, and focus returns to the More button when its menu closes.

    ```tsx
    import * as React from 'react'
    import {
      Button,
      SubdomainNavBar,
      type SubdomainNavBarHandle,
      type SubdomainNavBarSearchLabels,
      type SubdomainNavBarSearchProps,
      type SubdomainNavBarSearchResults,
    } from '@primer/react-brand'

    function Example() {
      const navRef = React.useRef<SubdomainNavBarHandle | null>(null)
      const [searchTerm, setSearchTerm] = React.useState('')
      const searchResults: SubdomainNavBarSearchResults = [
        {
          title: 'Group',
          results: [
            {
              title: 'Result',
              description: 'Result description',
              url: '/result',
              date: '2026-01-01',
            },
          ],
        },
      ]
      const labels = {
        searchLabel: 'Buscar',
        closeLabel: 'Cerrar',
        formatResultsHeading: (term: string) => `Resultados para “${term}”`,
        formatSuggestions: (count: number) => `${count} sugerencias.`,
      } satisfies Partial<SubdomainNavBarSearchLabels>
      const searchProps: SubdomainNavBarSearchProps = {
        placeholder: 'Buscar',
        keyboardShortcut: 'Command+Option+k',
        shortcutLabel: '⌘+⌥+k',
        labels,
        searchResults,
        searchTerm,
        onChange: event => setSearchTerm(event.currentTarget.value),
        onSubmit: event => event.preventDefault(),
      }

      return (
        <>
          <SubdomainNavBar ref={navRef} title="Subdomain">
            <SubdomainNavBar.Link href="/item">Item</SubdomainNavBar.Link>
            <SubdomainNavBar.Search {...searchProps} />
          </SubdomainNavBar>

          <Button onClick={() => navRef.current?.openSearch()}>Open search</Button>
          <Button onClick={() => navRef.current?.closeSearch()}>Close search</Button>
        </>
      )
    }
    ```

- [#1462](https://github.com/primer/brand/pull/1462) [`7080a2b`](https://github.com/primer/brand/commit/7080a2b92947b9dfc5ac8973a928e988ec922c13) Thanks [@rezrah](https://github.com/rezrah)! - Updated upstream dependency of `@primer/primitives` to 9.1.2.

## 0.74.0

### Minor Changes

- [#1429](https://github.com/primer/brand/pull/1429) [`e6d9665`](https://github.com/primer/brand/commit/e6d96657ccd48b0d7f65d20f127f04cc1b107cdd) Thanks [@danielguillan](https://github.com/danielguillan)! - Updated `MinimalFooter` visual design and added a center component prop and back to top control.

  - ⚠️ Manually check `MinimalFooter` on your site to ensure the new opinionated border and background defaults work with your design.
  - Added the optional `centerComponent` prop for exceptional page-specific content and the optional `MinimalFooter.BackToTop` control.
  - Replaced the full GitHub logo with the GitHub logomark and reorganized the footer into top, center, and bottom sections.

### Patch Changes

- [#1394](https://github.com/primer/brand/pull/1394) [`414e53f`](https://github.com/primer/brand/commit/414e53f6a27abc8c6fe8067ccb1477bb01c02677) Thanks [@stefankp](https://github.com/stefankp)! - Added JSON-based typography and size map exports at `@primer/brand-primitives/lib/design-tokens/json/typography.json` and `@primer/brand-primitives/lib/design-tokens/json/size.json`.

- [#1448](https://github.com/primer/brand/pull/1448) [`72fd3a6`](https://github.com/primer/brand/commit/72fd3a696f03f47876f3bf02e6e5187b0e1dc0f1) Thanks [@rezrah](https://github.com/rezrah)! - New tokens available for the `InlineCode` component:

  - `--brand-InlineCode-color-fg-default`
  - `--brand-InlineCode-color-fg-heading`
  - `--brand-InlineCode-bgColor`

## 0.73.0

### Patch Changes

- [#1438](https://github.com/primer/brand/pull/1438) [`baa0861`](https://github.com/primer/brand/commit/baa0861d4a05aabd703dd62059b85caf743f97d3) Thanks [@rezrah](https://github.com/rezrah)! - Added configurable `Card.Image` padding, which allows for full-bleed images to be displayed.

  Example:

  ```jsx
  <Card hasBorder>
    <Card.Image padding="none" {...rest} />
  </Card>
  ```

## 0.72.0

### Minor Changes

- [#1413](https://github.com/primer/brand/pull/1413) [`6288e69`](https://github.com/primer/brand/commit/6288e690492fc779819e65013f9a5b61bbf2b3b6) Thanks [@rezrah](https://github.com/rezrah)! - Added opt-in `position` and `padding` controls to `River.Visual` media in the `gridline` variant.

  🔗 Storybook examples:

  - [Center position](https://stunning-chainsaw-j82glqz.pages.github.io/brand/storybook/?path=/story/components-river-features-gridline-variants--grid-line-visual-position-center)
  - [Block-end position](https://stunning-chainsaw-j82glqz.pages.github.io/brand/storybook/?path=/story/components-river-features-gridline-variants--grid-line-visual-position-block-end)
  - [Block-end inline-start position](https://stunning-chainsaw-j82glqz.pages.github.io/brand/storybook/?path=/story/components-river-features-gridline-variants--grid-line-visual-position-block-end-inline-start)
  - [Block-end inline-end position](https://stunning-chainsaw-j82glqz.pages.github.io/brand/storybook/?path=/story/components-river-features-gridline-variants--grid-line-visual-position-block-end-inline-end)
  - [No padding](https://stunning-chainsaw-j82glqz.pages.github.io/brand/storybook/?path=/story/components-river-features-gridline-variants--grid-line-visual-padding-none)
  - [Padding on all sides](https://stunning-chainsaw-j82glqz.pages.github.io/brand/storybook/?path=/story/components-river-features-gridline-variants--grid-line-visual-padding-all)

### Patch Changes

- [#1412](https://github.com/primer/brand/pull/1412) [`6bf33b3`](https://github.com/primer/brand/commit/6bf33b3b17baafcda640de90fa96450427bbbef8) Thanks [@danielguillan](https://github.com/danielguillan)! - - Mapped the light and dark `--brand-color-text-link-rest` values to `blue-6` and `blue-1`.
  - Updated the light `--brand-color-canvas-muted` value to `#F9FBF9`.

## 0.71.0

### Minor Changes

- [#1370](https://github.com/primer/brand/pull/1370) [`93dcb13`](https://github.com/primer/brand/commit/93dcb134bcf9c6ce96d5aa81591dbcb1f5372747) Thanks [@stefankp](https://github.com/stefankp)! - Added a new JSON-based color map export at `/lib/design-tokens/json/colors.json`, listing color tokens from `@primer/brand-primitives`.

## 0.70.0

## 0.69.0

### Patch Changes

- [#1363](https://github.com/primer/brand/pull/1363) [`f3a70ed`](https://github.com/primer/brand/commit/f3a70ed8e2a160ccb4129e4ef21ecaf34ed113e8) Thanks [@rezrah](https://github.com/rezrah)! - Added the `--base-size-60` and `--base-size-88` base size tokens.

  Also exposed `60` and `88` through React components that use the base size scale, such as `Box` and `Stack`.

  ```tsx
  <Box padding={60} />
  <Box padding={88} />
  <Stack gap={60} />
  <Stack gap={88} />
  ```

- [#1363](https://github.com/primer/brand/pull/1363) [`f3a70ed`](https://github.com/primer/brand/commit/f3a70ed8e2a160ccb4129e4ef21ecaf34ed113e8) Thanks [@rezrah](https://github.com/rezrah)! - Updated the `LogoSuite` control hover color in light mode from `gray-2` to `gray-1`.

- [#1363](https://github.com/primer/brand/pull/1363) [`f3a70ed`](https://github.com/primer/brand/commit/f3a70ed8e2a160ccb4129e4ef21ecaf34ed113e8) Thanks [@rezrah](https://github.com/rezrah)! - Added `TextCursorAnimation` cursor color tokens. The light mode cursor color now uses `--base-color-scale-green-6`, while dark mode preserves the existing accent color.

## 0.68.0

### Minor Changes

- [#1353](https://github.com/primer/brand/pull/1353) [`d82cfa3`](https://github.com/primer/brand/commit/d82cfa3b47609ecf179356a47b0164741ccbf29b) Thanks [@rezrah](https://github.com/rezrah)! - Removed Pagination-specific CSS variables from `@primer/brand-*` packages. Pagination now uses the shared Brand `Button` component styling, so the previous custom token variables are no longer emitted or required:

  ```diff
  - --brand-pagination-link-bgColor-rest
  - --brand-pagination-link-bgColor-active
  - --brand-pagination-borderColor-hover
  ```

- [#1340](https://github.com/primer/brand/pull/1340) [`670f3e6`](https://github.com/primer/brand/commit/670f3e6c53980d65ac0cecfc02f5cc3899c2af24) Thanks [@rezrah](https://github.com/rezrah)! - - Visual changes to the `Pillar` component.

  - `Pillar.Icon` now defaults to a fixed green color with corresponding filled background. It now uses the `Icon` component internally for size parity with `Card.Icon`.
  - ⚠️ Removed the `Pillar.Icon` `color` prop and `PillarIconColors` type export. Pillar icons using the shared background now always render green. Remove `color` from existing `Pillar.Icon` usage.
  - ⚠️ Removed the `iconColor` field from `FlexTemplate` pillar items because it forwarded to the removed `Pillar.Icon` color prop.
  - Native SVG icons fit the shared background by default, and `hasBackground={false}` renders custom artwork without the shared background treatment.
  - ⚠️ Narrowed the `Pillar.Icon` `icon` prop type. It previously accepted arbitrary `ReactNode` values such as `string`, `number`, and `boolean`, but those values didn't render a usable icon. It now only accepts a valid icon component or icon element.

  - Removed the Pillar-specific icon color tokens from the package output.

    ```diff
    - --brand-Pillar-icon-color-default
    - --brand-Pillar-icon-color-{blue,coral,green,gray,indigo,lemon,lime,orange,pink,purple,red,teal,yellow}
    ```

  - Updated bordered Pillars to use a medium border radius.

  - Increased default size of `Pillar.Heading` from `subhead-large` to `6`

  - Increased `Pillar.Icon` default size from `24px` to `32px` and added extra space between it and the subsequent heading.

- [#1344](https://github.com/primer/brand/pull/1344) [`e54a442`](https://github.com/primer/brand/commit/e54a44216f7c67b198dfc2c7d445bc48dbfbd076) Thanks [@rezrah](https://github.com/rezrah)! - Updated Button appearance and API ergonomics:

  - ⚠️ Breaking change: Removed the `accent` Button variant. Use `primary` instead, which now applies the previous `accent` appearance.
  - Updated `secondary`, and `subtle` variant colors and state styles.
  - Updated Button hover background colors to use transitionable color values and standardized hover transitions with a 0.2s background color transition. Previously, they would not animate at all.
  - Updated Button border radius, medium Button sizing, and medium ActionMenu item height to better match the new Figma treatment.
  - Updated the shared medium control size token from `48px` to `43px`, so medium Button, ActionMenu, TextInput, and Select controls stay aligned.
  - Updated medium Button label typography to better match the new Figma treatment.
  - Fixed vertical alignment issues in the `Button` component so labels are centered consistently in browsers like Firefox.
  - Deprecated the `hasArrow` prop and hid Button arrows by default.
    - Note: `hasArrow` will be removed entirely in a future release.

### Patch Changes

- [#1353](https://github.com/primer/brand/pull/1353) [`d82cfa3`](https://github.com/primer/brand/commit/d82cfa3b47609ecf179356a47b0164741ccbf29b) Thanks [@rezrah](https://github.com/rezrah)! - Added new `MediaPlaylist` component, which can be used for presenting a list of YouTube videos.

  ```tsx
  <MediaPlaylist>
    <MediaPlaylist.Heading>Latest videos</MediaPlaylist.Heading>
    <MediaPlaylist.Item thumbnail={<img src="thumbnail.jpg" alt="" />}>
      <MediaPlaylist.ItemHeading title="Getting More from Every Copilot Interaction" description="10:57" />
      <MediaPlaylist.ItemContent>
        <Text as="p" variant="muted">
          See workflows for scoping context, choosing the right mode, and getting more focused Copilot answers.
        </Text>
      </MediaPlaylist.ItemContent>
      <MediaPlaylist.ItemMedia>
        <iframe
          title="Getting More from Every Copilot Interaction"
          src="https://www.youtube-nocookie.com/embed/ITxzBiTBZW0"
        />
      </MediaPlaylist.ItemMedia>
    </MediaPlaylist.Item>
  </MediaPlaylist>
  ```

  🔗 [See `MediaPlaylist` documentation for more usage examples](https://primer.style/brand/components/MediaPlaylist)

- [#1359](https://github.com/primer/brand/pull/1359) [`9c900e9`](https://github.com/primer/brand/commit/9c900e902b5cd9800ef083457d206490aefdb24a) Thanks [@rezrah](https://github.com/rezrah)! - Added and updated form control color tokens for `Checkbox`, `Radio`, and shared focus states.

  New tokens are now available:

  ```diff
  + --brand-control-color-focus
  + --brand-control-checkbox-bg-hover
  + --brand-control-checkbox-bg-checked-hover
  + --brand-control-checkbox-bg-checked-disabled
  + --brand-control-checkbox-bg-indeterminate-hover
  + --brand-control-checkbox-fg-checked-disabled
  + --brand-control-checkbox-border-hover
  + --brand-control-checkbox-border-checked-hover
  + --brand-control-checkbox-border-checked-disabled
  + --brand-control-checkbox-border-indeterminate-hover
  + --brand-control-checkbox-border-unchecked-disabled
  + --brand-control-radio-bg-hover
  + --brand-control-radio-bg-checked-hover
  + --brand-control-radio-border-hover
  + --brand-control-radio-border-checked-hover
  + --brand-control-radio-border-disabled
  + --brand-control-radio-dot-checked
  + --brand-control-radio-dot-checked-hover
  ```

  Existing tokens were also updated:

  ```diff
  /* light */
  - --brand-control-checkbox-bg-checked: var(--base-color-scale-black-0)
  + --brand-control-checkbox-bg-checked: var(--base-color-scale-green-6)
  - --brand-control-checkbox-bg-indeterminate: var(--base-color-scale-black-0)
  + --brand-control-checkbox-bg-indeterminate: var(--base-color-scale-green-6)
  - --brand-control-checkbox-bg-disabled: var(--base-color-scale-gray-1)
  + --brand-control-checkbox-bg-disabled: var(--brand-color-canvas-default)
  - --brand-control-checkbox-border-checked: var(--base-color-scale-black-0)
  + --brand-control-checkbox-border-checked: var(--base-color-scale-green-6)
  - --brand-control-checkbox-border-indeterminate: var(--base-color-scale-black-0)
  + --brand-control-checkbox-border-indeterminate: var(--base-color-scale-green-6)
  - --brand-control-checkbox-border-disabled: var(--base-color-scale-gray-2)
  + --brand-control-checkbox-border-disabled: var(--base-color-scale-gray-4)
  - --brand-control-radio-bg-disabled: var(--base-color-scale-gray-1)
  + --brand-control-radio-bg-disabled: var(--brand-color-canvas-default)
  - --brand-control-radio-border-checked: var(--base-color-scale-black-0)
  + --brand-control-radio-border-checked: var(--base-color-scale-green-6)

  /* dark */
  - --brand-control-checkbox-bg-checked: var(--base-color-scale-white-0)
  + --brand-control-checkbox-bg-checked: var(--base-color-scale-green-5)
  - --brand-control-checkbox-bg-indeterminate: var(--base-color-scale-white-0)
  + --brand-control-checkbox-bg-indeterminate: var(--base-color-scale-green-5)
  - --brand-control-checkbox-bg-disabled: var(--base-color-scale-gray-4)
  + --brand-control-checkbox-bg-disabled: var(--brand-color-canvas-default)
  - --brand-control-checkbox-fg-checked: var(--base-color-scale-black-0)
  + --brand-control-checkbox-fg-checked: var(--base-color-scale-white-0)
  - --brand-control-checkbox-border-checked: var(--base-color-scale-white-0)
  + --brand-control-checkbox-border-checked: #077726
  - --brand-control-checkbox-border-indeterminate: var(--base-color-scale-white-0)
  + --brand-control-checkbox-border-indeterminate: #077726
  - --brand-control-checkbox-border-disabled: var(--base-color-scale-gray-4)
  + --brand-control-checkbox-border-disabled: var(--base-color-scale-gray-5)
  - --brand-control-radio-bg-disabled: var(--base-color-scale-gray-4)
  + --brand-control-radio-bg-disabled: var(--brand-color-canvas-default)
  - --brand-control-radio-border-default: var(--base-color-scale-white-0)
  + --brand-control-radio-border-default: var(--base-color-scale-gray-4)
  - --brand-control-radio-border-checked: var(--base-color-scale-white-0)
  + --brand-control-radio-border-checked: #077726
  ```

## 0.67.0

### Patch Changes

- [#1314](https://github.com/primer/brand/pull/1314) [`9783702`](https://github.com/primer/brand/commit/9783702380855bcb2af2984a4c6972e89db0779b) Thanks [@rezrah](https://github.com/rezrah)! - Added `--brand-color-canvas-invert` design token, which is the inverse of `--brand-color-canvas-default`. Resolves to black in light mode and white in dark mode.

## 0.66.0

### Minor Changes

- [#1286](https://github.com/primer/brand/pull/1286) [`d948c46`](https://github.com/primer/brand/commit/d948c46b0afca36121a89dbdb32a6f7630873424) Thanks [@danielguillan](https://github.com/danielguillan)! - Updates to `RiverAccordion` component

  #### New Features

  - **New `RiverAccordion` prop**: `variant`. This prop controls the layout and appearance of the RiverAccordion component. Two variants are available: `default` and `gridline`.

    The `default` variant is the pre-existing `RiverAccordion` configuration and remains the default value.

    The `gridline` variant adds lateral padding and borders for use within bordered grid layouts, using a 50/50 column split.

    ```jsx
    <RiverAccordion variant="gridline" />
    ```

  #### Changes

  - **Updated accordion icons**: Replaced `PlusIcon` with `ChevronDownIcon`/`ChevronUpIcon` for better visual clarity of expand/collapse state.
  - **Updated default text size**: Text size in `RiverAccordion.Content` now defaults to `300` (previously `200`) for improved readability.

- [#1272](https://github.com/primer/brand/pull/1272) [`a386ed4`](https://github.com/primer/brand/commit/a386ed474be8954556d1dac62ec1d361a222cec2) Thanks [@danielguillan](https://github.com/danielguillan)! - Updated all base color scales and functional tokens.

  #### Design token updates

  - Updated all 13 base color scale palettes (`gray`, `blue`, `green`, `yellow`, `orange`, `red`, `purple`, `pink`, `coral`, `lemon`, `lime`, `teal`, `indigo`) in both light and dark modes
  - Updated `black-0` from `#1f2328` to `#000000` in both light and dark modes
  - Updated functional design tokens: `--brand-color-text-default`, `--brand-color-text-muted`, `--brand-color-border-default`, `--brand-color-border-subtle`, `--brand-color-border-muted`, `--brand-color-success-fg`, `--brand-color-success-emphasis`, `--brand-color-accent-primary`, and all hardcoded alpha tokens (`--brand-color-success-muted`, `--brand-color-error-muted`, `--brand-color-neutral-muted`, `--brand-color-neutral-subtle`)
  - Added new functional design tokens: `--brand-color-text-emphasized`, `--brand-color-text-link-rest`, `--brand-color-text-link-pressed`, `--brand-color-text-danger`, `--brand-color-danger-fg`, `--brand-color-danger-emphasis`, `--brand-color-danger-muted`, `--brand-color-danger-subtle`, `--brand-color-canvas-muted`
  - ⚠️ Deprecated `--brand-color-error-*` and `--brand-color-text-error` tokens, which are now aliased to the new `--brand-color-danger-*` and `--brand-color-text-danger` equivalents and will be removed in the future
  - ⚠️ Deprecated `--brand-color-text-subtle`, which is now remapped to the same value as `--brand-color-text-muted` and will be removed in the future
  - Updated `--brand-InlineLink-color-rest` and `--brand-InlineLink-color-pressed` to reference the new `--brand-color-text-link-rest` and `--brand-color-text-link-pressed` functional tokens
  - Updated `--brand-Link-color-accent` to reference the new `--brand-color-text-link-rest` functional token

### Patch Changes

- [#1299](https://github.com/primer/brand/pull/1299) [`ea8a60f`](https://github.com/primer/brand/commit/ea8a60f5f26b52532e13d4443ebc2cb04372674f) Thanks [@rezrah](https://github.com/rezrah)! - Upgraded dependencies to latest minor, patch, and select major versions.

  `@primer/react-brand`:

  - `autoprefixer`: 10.4.20 → 10.4.27
  - `css-loader`: 7.1.2 → 7.1.4
  - `mini-css-extract-plugin`: 2.9.2 → 2.10.2
  - `postcss`: 8.5.1 → 8.5.8
  - `postcss-loader`: 8.1.1 → 8.2.1
  - `postcss-preset-env`: 10.1.3 → 11.2.0
  - `webpack`: 5.101.3 → 5.105.4
  - `webpack-cli`: 6.0.1 → 7.0.2

  `@primer/brand-primitives`:

  - `@primer/primitives`: 9.1.1 → 9.1.2

  `@primer/brand-css`:

  - `autoprefixer`: 10.4.20 → 10.4.27
  - `postcss`: 8.5.1 → 8.5.8

## 0.65.1

## 0.65.0

### Minor Changes

- [#1257](https://github.com/primer/brand/pull/1257) [`f881785`](https://github.com/primer/brand/commit/f8817856b20280b7cf73de5ef45bf75090e1a4ee) Thanks [@rezrah](https://github.com/rezrah)! - Updates to design tokens for `FAQ`, `FAQGroup`, and `Accordion` components.

  - Removed `--brand-Accordion-border-color-emphasis` token
  - Removed `--brand-Accordion-toggle-color-end`
  - Removed `--brand-FAQ-color-tabBg-selected` token
  - Added `--brand-FAQGroup-buttonIndicator-idle`, `--brand-FAQGroup-buttonIndicator-hover`, `--brand-FAQGroup-buttonIndicator-active` tokens

- [#1231](https://github.com/primer/brand/pull/1231) [`d8b4d5e`](https://github.com/primer/brand/commit/d8b4d5e42109291942b670fc937a03acca84e6cc) Thanks [@danielguillan](https://github.com/danielguillan)! - Updates to `River` component

  #### New Features

  - **New `River` prop**: `variant`. This prop controls the layout and appearance of the River component. Two variants are available: `default` and `gridline`.

    The `default` variant is the pre-existing `River` configuration and remains the default value.

    The `gridline` variant adds lateral padding and borders for use within bordered grid layouts.

    ```jsx
    <River variant="gridline" />
    ```

  - **New `River.Visual` prop**: `imageBackgroundColor`. Set to `'subtle'` to create a full-bleed container with a background color and the image/video centered inside with padding.

    ```jsx
    <River variant="gridline">
      <River.Visual imageBackgroundColor="subtle">
        <img src="..." alt="..." />
      </River.Visual>
      <River.Content>...</River.Content>
    </River>
    ```

  - **New `River.Content` prop**: `align`. Controls vertical alignment of content within its container. Values: `'center'` (default), `'block-end'`.

  - **`EyebrowText` support**: `River.Content` now accepts `EyebrowText` as a child for adding small, uppercase labels above the heading.

    ```jsx
    <River.Content>
      <EyebrowText>Feature</EyebrowText>
      <Heading>Title</Heading>
      <Text>Description</Text>
    </River.Content>
    ```

  - **New `RiverBreakout` prop**: `variant`. This prop controls the layout and appearance of the RiverBreakout component. Two variants are available: `default` and `gridline`.

    The `gridline` variant adds horizontal border lines, lateral spacing, and supports vertical dividers for the trailing component on tablet+ viewports.

    ```jsx
    <RiverBreakout variant="gridline">
      <RiverBreakout.A11yHeading>Title</RiverBreakout.A11yHeading>
      <RiverBreakout.Visual>
        <img src="..." alt="..." />
      </RiverBreakout.Visual>
      <RiverBreakout.Content trailingComponent={Timeline} trailingComponentDivider>
        <Text>Description</Text>
      </RiverBreakout.Content>
    </RiverBreakout>
    ```

  - **`RiverBreakout` padded background support**: `RiverBreakout.Visual` now supports `imageBackgroundColor="subtle"` to display the visual with a padded background container that bleeds to the gridline borders.

### Patch Changes

- [#1248](https://github.com/primer/brand/pull/1248) [`39772c1`](https://github.com/primer/brand/commit/39772c1de0efcdbb18a1253511591f83531a5862) Thanks [@rezrah](https://github.com/rezrah)! - Added new tokens for `SubNav` component

## 0.64.0

## 0.63.0

## 0.62.0

### Minor Changes

- [#1225](https://github.com/primer/brand/pull/1225) [`a1caad6`](https://github.com/primer/brand/commit/a1caad612df348cfa657b844b94e33ab8f869791) Thanks [@rezrah](https://github.com/rezrah)! - **Breaking change:** Minimum Node.js version is now v24 (LTS)

  If you're using an older version, please upgrade to Node.js 24 LTS before updating to this release.

## 0.61.1

## 0.61.0

### Minor Changes

- [#1192](https://github.com/primer/brand/pull/1192) [`065fe69`](https://github.com/primer/brand/commit/065fe692b387041d52bc8d463e5708c794d6f3dc) Thanks [@rezrah](https://github.com/rezrah)! - > [!WARNING]

  > This release contains various breaking changes.
  > Review these notes carefully and validate the updated typography in your project before upgrading.

  Improved typographic defaults for all text design tokens:

  - Replaced heading weight values with explicit font axis values ranging between `410` to `550`.
  - Backfilled `--brand-text.subhead-*` letter-spacing tokens and moved its weight settings to numeric axis values with breakpoint-specific adjustments.
  - Expanded the `--brand-text-weight-*` collection with named grades (`extralight` through `heavy`) mapped to Mona Sans numeric values while keeping the legacy numeric steps for compatibility.
  - Loosened text `line-heights` for body sizes (e.g `200`) and added refined responsive values at 768px/1012px to improve readability across breakpoints.
  - Updated text `letter-spacing` so sizes `100`–`800` now default to neutral or slightly positive tracking, reserving negative spacing only for the largest size at the widest viewport.
  - A stylesheet for typography design tokens has been removed from the package. A replacement stylesheet with responsive values is available as a replacement.

    ```diff
    - @primer/brand-primitives/lib/design-tokens/css/tokens/functional/typography/typography.css
    ```

    Prefer:

    ```diff
    + @primer/brand-primitives/lib/design-tokens/css/tokens/functional/typography/typography-responsive.css
    ```

  <details>
    <summary>Open to see all changes</summary>

  ```diff
  - --base-text-weight-normal: 450;
  + --base-text-weight-normal: 400;
  ```

  ```diff
  + --base-text-weight-regular: 400;
  ```

  ```diff
  - --brand-text-letterSpacing-1000: -0.03em;
  + --brand-text-letterSpacing-1000: 0;
  ```

  ```diff
  - --brand-text-letterSpacing-900: -0.02em;
  + --brand-text-letterSpacing-900: 0;
  ```

  ```diff
  - --brand-text-letterSpacing-800: -0.02em;
  + --brand-text-letterSpacing-800: 0;
  ```

  ```diff
  - --brand-text-letterSpacing-700: -0.02em;
  + --brand-text-letterSpacing-700: 0;
  ```

  ```diff
  - --brand-text-letterSpacing-600: -0.02em;
  + --brand-text-letterSpacing-600: 0;
  ```

  ```diff
  - --brand-text-letterSpacing-500: -0.01em;
  + --brand-text-letterSpacing-500: 0;
  ```

  ```diff
  - --brand-text-letterSpacing-400: 0em;
  + --brand-text-letterSpacing-400: 0;
  ```

  ```diff
  - --brand-text-letterSpacing-350: 0em;
  + --brand-text-letterSpacing-350: 0.18px;
  ```

  ```diff
  - --brand-text-letterSpacing-300: 0em;
  + --brand-text-letterSpacing-300: 0.18px;
  ```

  ```diff
  - --brand-text-letterSpacing-200: 0em;
  + --brand-text-letterSpacing-200: 0.24px;
  ```

  ```diff
  - --brand-text-letterSpacing-100: 0.02em;
  + --brand-text-letterSpacing-100: 0.21px;
  ```

  ```diff
  - --brand-text-lineHeight-1000: 1.1;
  + --brand-text-lineHeight-1000: 1.149;
  ```

  ```diff
  - --brand-text-lineHeight-900: 1.1;
  + --brand-text-lineHeight-900: 1.2;
  ```

  ```diff
  - --brand-text-lineHeight-600: 1.2;
  + --brand-text-lineHeight-600: 1.3;
  ```

  ```diff
  - --brand-text-lineHeight-400: 1.3;
  + --brand-text-lineHeight-400: 1.4;
  ```

  ```diff
  - --brand-text-lineHeight-350: 1.3;
  + --brand-text-lineHeight-350: 1.5;
  ```

  ```diff
  - --brand-text-weight-1000: var(--base-text-weight-bold);
  + --brand-text-weight-heavy: 550;
  ```

  ```diff
  - --brand-text-weight-900: var(--base-text-weight-semibold);
  + --brand-text-weight-extrabold: 543;
  ```

  ```diff
  - --brand-text-weight-800: var(--base-text-weight-semibold);
  + --brand-text-weight-bold: 537;
  ```

  ```diff
  - --brand-text-weight-700: var(--base-text-weight-semibold);
  + --brand-text-weight-semibold: 525;
  ```

  ```diff
  - --brand-text-weight-600: var(--base-text-weight-semibold);
  + --brand-text-weight-medium: 500;
  ```

  ```diff
  - --brand-text-weight-500: var(--base-text-weight-semibold);
  + --brand-text-weight-normal: 400;
  ```

  ```diff
  - --brand-text-weight-400: var(--base-text-weight-semibold);
  + --brand-text-weight-regular: 400;
  ```

  ```diff
  - --brand-text-weight-350: var(--base-text-weight-semibold);
  + --brand-text-weight-light: 400;
  ```

  ```diff
  + --brand-text-weight-extralight: 400;
  ```

  ```diff
  + --brand-text-weight-1000: var(--base-text-weight-normal);
  ```

  ```diff
  + --brand-text-weight-900: var(--base-text-weight-normal);
  ```

  ```diff
  + --brand-text-weight-800: var(--base-text-weight-normal);
  ```

  ```diff
  + --brand-text-weight-700: var(--base-text-weight-normal);
  ```

  ```diff
  + --brand-text-weight-600: var(--base-text-weight-normal);
  ```

  ```diff
  + --brand-text-weight-500: var(--base-text-weight-normal);
  ```

  ```diff
  + --brand-text-weight-400: var(--base-text-weight-normal);
  ```

  ```diff
  + --brand-text-weight-350: var(--base-text-weight-normal);
  ```

  ```diff
  - --brand-text-subhead-weight-large: var(--base-text-weight-semibold);
  + --brand-text-subhead-weight-large: 475;
  ```

  ```diff
  - --brand-text-subhead-weight-medium: var(--base-text-weight-semibold);
  + --brand-text-subhead-weight-medium: 550;
  ```

  ```diff
  + --brand-text-subhead-letterSpacing-large: 0.1px;
  ```

  ```diff
  + --brand-text-subhead-letterSpacing-medium: 0.24px;
  ```

  ```diff
  - --brand-heading-weight-1000: var(--base-text-weight-bold);
  + --brand-heading-weight-1000: 425;
  ```

  ```diff
  - --brand-heading-weight-900: var(--base-text-weight-semibold);
  + --brand-heading-weight-900: 425;
  ```

  ```diff
  - --brand-heading-weight-800: var(--base-text-weight-semibold);
  + --brand-heading-weight-800: 450;
  ```

  ```diff
  - --brand-heading-weight-700: var(--base-text-weight-semibold);
  + --brand-heading-weight-700: 460;
  ```

  ```diff
  - --brand-heading-weight-600: var(--base-text-weight-semibold);
  + --brand-heading-weight-600: 460;
  ```

  ```diff
  - --brand-heading-weight-500: var(--base-text-weight-semibold);
  + --brand-heading-weight-500: 480;
  ```

  ```diff
  - --brand-heading-weight-400: var(--base-text-weight-semibold);
  + --brand-heading-weight-400: 480;
  ```

  ```diff
  - --brand-fontStack-monospace: ui-monospace, SFMono-Regular, SF Mono, Menlo, Consolas, Liberation Mono, monospace;
  + --brand-fontStack-monospace: "Mona Sans Mono", monospace;
  ```

  ```diff
  - --brand-text-lineHeight-1000: 1.05;
  + --brand-text-lineHeight-1000: 1.08;
  ```

  ```diff
  - --brand-text-lineHeight-900: 1.05;
  + --brand-text-lineHeight-900: 1.2;
  ```

  ```diff
  + --brand-text-lineHeight-800: 1.2;
  ```

  ```diff
  - --brand-text-size-1000: 4rem;
  + --brand-text-size-1000: 3.5rem;
  ```

  ```diff
  - --brand-text-size-800: 2.25rem;
  + --brand-text-size-800: 2.5rem;
  ```

  ```diff
  - --brand-text-size-700: 2.25rem;
  + --brand-text-size-700: 2.125rem;
  ```

  ```diff
  - --brand-text-size-600: 2rem;
  + --brand-text-size-600: 1.75rem;
  ```

  ```diff
  + --brand-text-size-500: 1.5rem;
  ```

  ```diff
  + --brand-text-size-400: 1.25rem;
  ```

  ```diff
  + --brand-text-subhead-weight-large: 525;
  ```

  ```diff
  + --brand-text-letterSpacing-1000: -0.035em;
  ```

  ```diff
  - --brand-text-lineHeight-1000: 1;
  + --brand-text-lineHeight-1000: 1.08;
  ```

  ```diff
  - --brand-text-lineHeight-900: 1;
  + --brand-text-lineHeight-900: 1.1;
  ```

  ```diff
  + --brand-text-lineHeight-800: 1.18;
  ```

  ```diff
  - --brand-text-lineHeight-500: 1.2;
  + --brand-text-lineHeight-500: 1.35;
  ```

  ```diff
  - --brand-text-size-1000: 6rem;
  + --brand-text-size-1000: 4rem;
  ```

  ```diff
  - --brand-text-size-900: 4.5rem;
  + --brand-text-size-900: 3.5rem;
  ```

  ```diff
  - --brand-text-size-800: 4rem;
  + --brand-text-size-800: 3rem;
  ```

  ```diff
  - --brand-text-size-700: 3rem;
  + --brand-text-size-700: 2.5rem;
  ```

  ```diff
  - --brand-text-size-600: 2.5rem;
  + --brand-text-size-600: 2.125rem;
  ```

  ```diff
  - --brand-text-size-500: 2rem;
  + --brand-text-size-500: 1.75rem;
  ```

  ```diff
  - --brand-text-size-400: 1.5rem;
  + --brand-text-size-400: 1.375rem;
  ```

  ```diff
  + --brand-text-subhead-weight-large: 500;
  ```

  ```diff
  + --brand-text-subhead-size-large: 1.25rem;
  ```

  ```diff
  + --brand-text-codeInline-size: 0.9285em;
  ```

  ```diff
  + --brand-text-codeBlock-lineHeight: 1.5385;
  ```

  ```diff
  + --brand-text-codeBlock-size: 0.8125rem;
  ```

  ```diff
  + --brand-text-caption-lineHeight: 1.3333;
  ```

  ```diff
  + --brand-text-caption-size: 0.75rem;
  ```

  ```diff
  + --brand-text-body-lineHeight-small: 1.6666;
  ```

  ```diff
  + --brand-text-body-lineHeight-medium: 1.4285;
  ```

  ```diff
  + --brand-text-body-lineHeight-large: 1.5;
  ```

  ```diff
  + --brand-text-body-size-small: 0.75rem;
  ```

  ```diff
  + --brand-text-body-size-medium: 0.875rem;
  ```

  ```diff
  + --brand-text-body-size-large: 1rem;
  ```

  ```diff
  + --brand-text-subtitle-lineHeight: 1.6;
  ```

  ```diff
  + --brand-text-subtitle-size: 1.25rem;
  ```

  ```diff
  + --brand-text-title-lineHeight-small: 1.5;
  ```

  ```diff
  + --brand-text-title-lineHeight-medium: 1.6;
  ```

  ```diff
  + --brand-text-title-lineHeight-large: 1.5;
  ```

  ```diff
  + --brand-text-title-size-small: 1rem;
  ```

  ```diff
  + --brand-text-title-size-medium: 1.25rem;
  ```

  ```diff
  + --brand-text-title-size-large: 2rem;
  ```

  ```diff
  + --brand-text-display-lineHeight: 1.4;
  ```

  ```diff
  + --brand-text-display-size: 2.5rem;
  ```

  ```diff
  + --brand-text-display-lineBoxHeight: 1.4;
  ```

  ```diff
  + --brand-fontStack-sansSerifDisplay: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji';
  ```

  ```diff
  - --brand-fontStack-sansSerif: 'Mona Sans', 'MonaSansFallback', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji';
  + --brand-fontStack-sansSerif: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji';
  ```

  ```diff
  - --brand-fontStack-system: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji';
  + --brand-fontStack-system: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji';
  ```

  ```diff
  + --brand-text-codeInline-weight: var(--base-text-weight-normal);
  ```

  ```diff
  + --brand-text-codeBlock-weight: var(--base-text-weight-normal);
  ```

  ```diff
  + --brand-text-caption-weight: var(--base-text-weight-normal);
  ```

  ```diff
  + --brand-text-body-weight: var(--base-text-weight-normal);
  ```

  ```diff
  + --brand-text-subtitle-weight: var(--base-text-weight-normal);
  ```

  ```diff
  + --brand-text-title-weight-small: var(--base-text-weight-semibold);
  ```

  ```diff
  + --brand-text-title-weight-medium: var(--base-text-weight-semibold);
  ```

  ```diff
  + --brand-text-title-weight-large: var(--base-text-weight-semibold);
  ```

  ```diff
  + --brand-text-display-weight: var(--base-text-weight-medium);
  ```

  ```diff
  + --brand-text-codeInline-shorthand: var(--brand-text-codeInline-weight) var(--brand-text-codeInline-size) var(--brand-fontStack-monospace);
  ```

  ```diff
  + --brand-text-codeBlock-shorthand: var(--brand-text-codeBlock-weight) var(--brand-text-codeBlock-size)/var(--brand-text-codeBlock-lineHeight) var(--brand-fontStack-monospace);
  ```

  ```diff
  + --brand-text-caption-shorthand: var(--brand-text-caption-weight) var(--brand-text-caption-size)/var(--brand-text-caption-lineHeight) var(--brand-fontStack-sansSerif);
  ```

  ```diff
  + --brand-text-body-shorthand-small: var(--brand-text-body-weight) var(--brand-text-body-size-small)/var(--brand-text-body-lineHeight-small) var(--brand-fontStack-sansSerif);
  ```

  ```diff
  + --brand-text-body-shorthand-medium: var(--brand-text-body-weight) var(--brand-text-body-size-medium)/var(--brand-text-body-lineHeight-medium) var(--brand-fontStack-sansSerif);
  ```

  ```diff
  + --brand-text-body-shorthand-large: var(--brand-text-body-weight) var(--brand-text-body-size-large)/var(--brand-text-body-lineHeight-large) var(--brand-fontStack-sansSerif);
  ```

  ```diff
  + --brand-text-subtitle-shorthand: var(--brand-text-subtitle-weight) var(--brand-text-subtitle-size)/var(--brand-text-subtitle-lineHeight) var(--brand-fontStack-sansSerifDisplay);
  ```

  ```diff
  + --brand-text-title-shorthand-small: var(--brand-text-title-weight-small) var(--brand-text-title-size-small)/var(--brand-text-title-lineHeight-small) var(--brand-fontStack-sansSerif);
  ```

  ```diff
  + --brand-text-title-shorthand-medium: var(--brand-text-title-weight-medium) var(--brand-text-title-size-medium)/var(--brand-text-title-lineHeight-medium) var(--brand-fontStack-sansSerifDisplay);
  ```

  ```diff
  + --brand-text-title-shorthand-large: var(--brand-text-title-weight-large) var(--brand-text-title-size-large)/var(--brand-text-title-lineHeight-large) var(--brand-fontStack-sansSerifDisplay);
  ```

  ```diff
  + --brand-text-display-shorthand: var(--brand-text-display-weight) var(--brand-text-display-size)/var(--brand-text-display-lineHeight) var(--brand-fontStack-sansSerifDisplay);
  ```

  </details>

## 0.60.1

## 0.60.0

## 0.59.2

## 0.59.1

## 0.59.0

## 0.58.2

## 0.58.1

## 0.58.0

## 0.57.2

## 0.57.1

## 0.57.0

### Patch Changes

- [#1113](https://github.com/primer/brand/pull/1113) [`30d9f1f`](https://github.com/primer/brand/commit/30d9f1fb154fb23fb78c6902b0f85bb0db8e0f70) Thanks [@danielguillan](https://github.com/danielguillan)! - Updated the layout of single item `PricingOptions`

## 0.56.3

## 0.56.2

## 0.56.1

## 0.56.0

## 0.55.0

### Minor Changes

- [#1035](https://github.com/primer/brand/pull/1035) [`4b854e6`](https://github.com/primer/brand/commit/4b854e69b5bd9d76a4e5500535716a72802f06f5) Thanks [@danielguillan](https://github.com/danielguillan)! - :warning: Breaking changes to the following design tokens:

  ```diff
  - --brand-LogoSuite-logobar-columnGap
  + --brand-LogoSuite-logobar-columnGap-default
  + --brand-LogoSuite-logobar-columnGap-condensed

  - --brand-LogoSuite-logobar-marquee-gap
  + --brand-LogoSuite-logobar-marquee-gap-default
  + --brand-LogoSuite-logobar-marquee-gap-condensed

  ```

## 0.54.2

### Patch Changes

- [#1034](https://github.com/primer/brand/pull/1034) [`0d3a198`](https://github.com/primer/brand/commit/0d3a1988a39ec97fa92c56815ccead7d22a41e78) Thanks [@rezrah](https://github.com/rezrah)! - Added new tokens for LogoSuite play/pause controls for improved visual contrast and granular customization

  ```diff
  + --brand-LogoSuite-color-control-rest
  + --brand-LogoSuite-color-control-hover
  ```

## 0.54.1

## 0.54.0

## 0.53.0

### Patch Changes

- [#976](https://github.com/primer/brand/pull/976) [`4cdb794`](https://github.com/primer/brand/commit/4cdb7943f5759c7a0bb5dd1499a5c71f7e9c9c6f) Thanks [@danielguillan](https://github.com/danielguillan)! - Added a new `350` step to the typographic scale.

  E.g.

  ```css
  .Some-text {
    font-weight: var(--brand-text-weight-350);
    font-size: var(--brand-text-size-350);
    line-height: var(--brand-text-lineHeight-350);
    letter-spacing: var(--brand-text-letterSpacing-350);
  }
  ```

- [#1002](https://github.com/primer/brand/pull/1002) [`84d8e52`](https://github.com/primer/brand/commit/84d8e52f4b3f4c9a49cb9417f1f4a6c96649264e) Thanks [@danielguillan](https://github.com/danielguillan)! - - Updated styles and layout in `PricingOptions` for a more condensed design.

  - Added new `variant` options to support `gradient` styling in `PricingOptions`: `default-gradient` and `cards-gradient`.

  Usage example:

  ```jsx
  <PricingOptions variant="default-gradient">{/*...*/}</PricingOptions>
  ```

- [#1005](https://github.com/primer/brand/pull/1005) [`dcfdb2c`](https://github.com/primer/brand/commit/dcfdb2c75e76158efb8e9a06898ce652881a55e4) Thanks [@rezrah](https://github.com/rezrah)! - Updated dark mode color values for `canvas.default` and `black.0`

  ```diff
  - --base-color-scale-black-0: #0d1117
  + --base-color-scale-black-0: #000000
  ```

  ```diff
  - --brand-color-canvas-default: var(--base-color-scale-gray-9)
  + --brand-color-canvas-default: var(--base-color-scale-black-0)
  ```

## 0.52.0

### Patch Changes

- [#986](https://github.com/primer/brand/pull/986) [`c9f10ec`](https://github.com/primer/brand/commit/c9f10ec9d5b40a686bb9f5e88ccb22b47153a047) Thanks [@rezrah](https://github.com/rezrah)! - Visual updates to `Button` and `ActionMenu` components.

  - `secondary` button variants now feature lighter border colors.
  - `subtle` button variants now feature a semi-transparent background color in `rest` state.
  - `accent` button variants in dark mode now use a darker hue for parity with its GitHub product counterpart.

## 0.51.1

## 0.51.0

## 0.50.0

### Patch Changes

- [#958](https://github.com/primer/brand/pull/958) [`3b391a5`](https://github.com/primer/brand/commit/3b391a5d2577f5bdd108b78f04bc8ef444118c44) Thanks [@rezrah](https://github.com/rezrah)! - Added new design tokens for a fourth pricing option item

  ```css
  --brand-PricingOptions-items4-container-padding-inline
  --brand-PricingOptions-items4-gap
  ```

- [#955](https://github.com/primer/brand/pull/955) [`2daaff8`](https://github.com/primer/brand/commit/2daaff87503192af74cb54bf37f3eb696c699a23) Thanks [@rezrah](https://github.com/rezrah)! - Added tokens for `accent` and `subtle` button variants.

  ```css
    --brand-button-accent-bgColor-rest
    --brand-button-accent-bgColor-hover
    --brand-button-accent-bgColor-active
    --brand-button-accent-bgColor-disabled
    --brand-button-accent-fgColor-rest
    --brand-button-accent-fgColor-disabled
    --brand-button-subtle-bgColor-rest
    --brand-button-subtle-bgColor-hover
    --brand-button-subtle-bgColor-active
  ```

  Removed the following tokens for `subtle` variant as they are no longer needed:

  ```css
  --brand-button-subtle-borderColor-rest
  --brand-button-subtle-borderColor-hover
  --brand-button-subtle-borderColor-active
  ```

## 0.49.0

## 0.48.0

### Patch Changes

- [#942](https://github.com/primer/brand/pull/942) [`5f31936`](https://github.com/primer/brand/commit/5f319362d85ea79fabf6b5239848cc30503b1ccd) Thanks [@danielguillan](https://github.com/danielguillan)! - Update the default `primary` and `secondary` accent color tokens from `pink` and `purple` to `green` and `yellow`, respectively.

## 0.47.2

## 0.47.1

## 0.47.0

## 0.46.0

### Minor Changes

- [#893](https://github.com/primer/brand/pull/893) [`d3c1ee2a`](https://github.com/primer/brand/commit/d3c1ee2a5fb3d35b9d34d4d11a920cbd8ae7183e) Thanks [@rezrah](https://github.com/rezrah)! - Updated secondary `Button` variant borders from `subtle` to `default` color for improved contrast.

### Patch Changes

- [#883](https://github.com/primer/brand/pull/883) [`965a7865`](https://github.com/primer/brand/commit/965a7865f8f2aa4fd5c6a150ae58bf72c0a457c9) Thanks [@rezrah](https://github.com/rezrah)! - Added new token for river breakout vertical spacing:

  ```
  --brand-River-spacing-innerY
  ```

- [#879](https://github.com/primer/brand/pull/879) [`4f92311f`](https://github.com/primer/brand/commit/4f92311fbae6f6738b12113d0125608bc3d2faa8) Thanks [@rezrah](https://github.com/rezrah)! - Added new accordion toggle color variables

  ```
  --brand-Accordion-toggle-color-default;
  --brand-Accordion-toggle-color-blue;
  --brand-Accordion-toggle-color-blue-purple-start;
  --brand-Accordion-toggle-color-blue-purple-end;
  --brand-Accordion-toggle-color-coral;
  --brand-Accordion-toggle-color-green;
  --brand-Accordion-toggle-color-green-blue-start;
  --brand-Accordion-toggle-color-green-blue-end;
  --brand-Accordion-toggle-color-gray;
  --brand-Accordion-toggle-color-indigo;
  --brand-Accordion-toggle-color-lemon;
  --brand-Accordion-toggle-color-lime;
  --brand-Accordion-toggle-color-orange;
  --brand-Accordion-toggle-color-pink;
  --brand-Accordion-toggle-color-pink-blue-start;
  --brand-Accordion-toggle-color-pink-blue-end;
  --brand-Accordion-toggle-color-purple;
  --brand-Accordion-toggle-color-purple-red-start;
  --brand-Accordion-toggle-color-purple-red-end;
  --brand-Accordion-toggle-color-red;
  --brand-Accordion-toggle-color-red-orange-start;
  --brand-Accordion-toggle-color-red-orange-end;
  --brand-Accordion-toggle-color-teal;
  --brand-Accordion-toggle-color-yellow;
  ```

## 0.45.1

## 0.45.0

### Patch Changes

- [#863](https://github.com/primer/brand/pull/863) [`00ef0694`](https://github.com/primer/brand/commit/00ef06945e2f856335d7b6d613c69e376f28ee0c) Thanks [@rezrah](https://github.com/rezrah)! - Added new design tokens for `Testimonial` and `FrostedGlassVFX` components

  ```
  :root {
    --brand-Testimonial-borderMask-default
    --brand-Testimonial-borderMask-subtle
    --brand-FrostedGlassVFX-bgColor
    --brand-FrostedGlassVFX-boxShadow
    --brand-FrostedGlassVFX-borderMask
    --brand-FrostedGlassVFX-blurIntensity-high
    --brand-FrostedGlassVFX-blurIntensity-medium
    --brand-FrostedGlassVFX-blurIntensity-low
  }
  ```

## 0.44.1

## 0.44.0

## 0.43.0

## 0.42.1

## 0.42.0

### Minor Changes

- [#798](https://github.com/primer/brand/pull/798) [`af335d37`](https://github.com/primer/brand/commit/af335d376b25edfda0feddd7afd45dacf549eeac) Thanks [@joshfarrant](https://github.com/joshfarrant)! - ⚠️ Breaking change: Removed all Card-icon-background/color tokens (eg `--brand-Card-icon-background-blue`, `--brand-Card-icon-color-orange`)

## 0.41.0

### Minor Changes

- [#774](https://github.com/primer/brand/pull/774) [`a6baf41d`](https://github.com/primer/brand/commit/a6baf41dfbb3ac54b12c41ba196b256be3a9315d) Thanks [@joshfarrant](https://github.com/joshfarrant)! - Fixed issue where `Button` component would reflow and break over multiple lines when its text content exceeded the viewport width.

  :warning: Breaking changes to the following design tokens:

  ```diff
  - --brand-control-medium-paddingBlock
  + --brand-control-medium-paddingBlock-normal
  ```

  ```diff
  - --brand-control-large-paddingBlock
  + --brand-control-large-paddingBlock-normal
  ```

  Additional tokens added:

  ```diff
  + --brand-control-medium-paddingBlock-condensed
  + --brand-control-large-paddingBlock-condensed
  ```

### Patch Changes

- [#791](https://github.com/primer/brand/pull/791) [`8105b6a3`](https://github.com/primer/brand/commit/8105b6a31ad61f90a07ca67417552795cf4237c0) Thanks [@joshfarrant](https://github.com/joshfarrant)! - Increased spacing between `River` components on narrow viewports from `28px` to `36px`

- [#769](https://github.com/primer/brand/pull/769) [`41531950`](https://github.com/primer/brand/commit/4153195009f1a0e37b117546b543b476f970245a) Thanks [@danielguillan](https://github.com/danielguillan)! - Adjust text 800 line height

## 0.40.1

### Patch Changes

- [#736](https://github.com/primer/brand/pull/736) [`73cf706e`](https://github.com/primer/brand/commit/73cf706ec83c00c19fbdca4ab4349c7fa931e784) Thanks [@lukasoppermann](https://github.com/lukasoppermann)! - Replaced the `--brand-VideoPlayer-tooltip-padding` design token in the `VideoPlayer` component with two new tokens that separately account for padding along each axis: `--brand-VideoPlayer-tooltip-padding-inline` and `--brand-VideoPlayer-tooltip-padding-block`.

  _Note: This update does not introduce any visual changes. Please update any manual references to `--brand-VideoPlayer-tooltip-padding` to use the new tokens._

  ```diff
  - --brand-VideoPlayer-tooltip-padding
  + --brand-VideoPlayer-tooltip-padding-inline
  + --brand-VideoPlayer-tooltip-padding-block
  ```

- [#738](https://github.com/primer/brand/pull/738) [`f6bab573`](https://github.com/primer/brand/commit/f6bab573c5c7d690c7f49f8b2bfe4b2e8fa49fa9) Thanks [@lukasoppermann](https://github.com/lukasoppermann)! - Fixed line formatting in `functional/size/size-coarse.css` and `functional/size/size-fine.css`

  E.g.

  ```diff
  -    @media (pointer: coarse) { :root {
  -  --brand-controlStack-medium-gap-auto: var(--base-size-12);
  -  --brand-controlStack-small-gap-auto: var(--base-size-16);
  -  --brand-control-minTarget-auto: var(--base-size-44);
  -}}
  +@media (pointer: coarse) {
  +  :root {
  +    --brand-controlStack-medium-gap-auto: var(--base-size-12);
  +    --brand-controlStack-small-gap-auto: var(--base-size-16);
  +    --brand-control-minTarget-auto: var(--base-size-44);
  +  }
  +}
  ```

## 0.40.0

## 0.39.0

### Minor Changes

- [#717](https://github.com/primer/brand/pull/717) [`24fc6d02`](https://github.com/primer/brand/commit/24fc6d0268ca1b12a9c77874fd980a67bdd11089) Thanks [@rezrah](https://github.com/rezrah)! - Change to `xxlarge` breakpoint and the addition of two new base scale size tokens.

  Outcome of an upgrade to Primer Primitives `v9` release.

  ```diff
  + --base-size-2: 0.125rem;
  ```

  ```diff
  + --base-size-6: 0.375rem;
  ```

  ```diff
  - --brand-breakpoint-xxlarge: 90rem;
  + --brand-breakpoint-xxlarge: 87.5rem;
  ```

  ```diff
  - @custom-media --brand-viewportRange-wide-viewport (min-width: 90rem);
  + @custom-media --brand-viewportRange-wide-viewport (min-width: 87.5rem);
  ```

## 0.38.0

### Minor Changes

- [#691](https://github.com/primer/brand/pull/691) [`34e7aa8b`](https://github.com/primer/brand/commit/34e7aa8b5153d5bdb035e2e93119418bd60c0045) Thanks [@joshfarrant](https://github.com/joshfarrant)! - > **Warning**

  > This update contains a breaking visual change to the `LogoSuite` component. `LogoSuite` components without a specified `variant` prop will now automatically apply either `emphasis` or `muted` styles depending on the number of logos in the `LogoBar`.

  - Added new default behaviour to the `variant` prop of the `LogoSuite` component. If `variant` is `undefined` then either `emphasis` or `muted` styles are automatically applied depending on the number of logos in the `LogoBar`. Five or fewer logos apply the `emphasis` style, while six or more use the `muted` style.
  - Reduced `LogoSuite` size on mobile viewports.

## 0.37.0

## 0.36.0

## 0.35.0

### Patch Changes

- [#623](https://github.com/primer/brand/pull/623) [`8727997c`](https://github.com/primer/brand/commit/8727997c876ec59a2a768c4615509afa492b2aa5) Thanks [@rezrah](https://github.com/rezrah)! - Added `--brand-CTABanner-bgColor` token to `CTABanner` for easier customisation of the banners background color, when enabled.

## 0.34.3

### Patch Changes

- [#632](https://github.com/primer/brand/pull/632) [`77b98a4c`](https://github.com/primer/brand/commit/77b98a4c5e399d4e33722ad92e6f54fd730f69d3) Thanks [@joshfarrant](https://github.com/joshfarrant)! - Partial revert of changes to the `LogoSuite` logobar elements.

  To allow optimal treatment of logos based on their respective file formats, `<img>` tag will continue be styled with a CSS filter, whereas inline `<svg>` elements will be styled with CSS fill.

## 0.34.2

## 0.34.1

## 0.34.0

### Minor Changes

- [#547](https://github.com/primer/brand/pull/547) [`9cef031`](https://github.com/primer/brand/commit/9cef031eded3e4345b00c0e95ba6e397f1e31969) Thanks [@mperrotti](https://github.com/mperrotti)! - Adds a Tooltip component.

  Example:

  ```jsx
  <Tooltip text="Hello, Tooltip!">
    <Button>Hover me</Button>
  </Tooltip>
  ```

## 0.33.0

### Patch Changes

- [#566](https://github.com/primer/brand/pull/566) [`eaeb50e`](https://github.com/primer/brand/commit/eaeb50e31e87748c7d1aadcdfa9518c28ee31765) Thanks [@joshfarrant](https://github.com/joshfarrant)! - Adjusted block padding of small button controls from `12px` to `8px`.

  This change affects all small size `Button` and `ActionMenu` instances.

## 0.32.0

## 0.31.0

## 0.30.3

## 0.30.2

## 0.30.1

## 0.30.0

### Minor Changes

- [#507](https://github.com/primer/brand/pull/507) [`2309d7d`](https://github.com/primer/brand/commit/2309d7d5d96c3f390661117d56e77fe828ff0154) Thanks [@langermank](https://github.com/langermank)! - Renames --brand-Image-ratio-custom to --brand-image-aspectRatio

### Patch Changes

- [#506](https://github.com/primer/brand/pull/506) [`3b6eb7b`](https://github.com/primer/brand/commit/3b6eb7b84bca8dab2f1e4957b8605ade4764a9de) Thanks [@langermank](https://github.com/langermank)! - Remove unused ActionMenu color tokens

  Tokens removed:
  --brand-ActionMenu-color-border-rest
  --brand-ActionMenu-color-border-hover
  --brand-ActionMenu-color-border-active

## 0.29.1

## 0.29.0

### Minor Changes

- [#442](https://github.com/primer/brand/pull/442) [`d2408f2`](https://github.com/primer/brand/commit/d2408f23460562e8cabfa5d059444a352fd61cdc) Thanks [@langermank](https://github.com/langermank)! - - Change base color scales to hex instead of hsl

  - Adds new tokens for `VideoPlayer`

- [#487](https://github.com/primer/brand/pull/487) [`6cdeba7`](https://github.com/primer/brand/commit/6cdeba7bbf3bc2a1ba2eb4483cb15a63744f8525) Thanks [@rezrah](https://github.com/rezrah)! - New tokens available for the new eyebrow banner component:

  ```css
  --brand-Eyebrowbanner-bgColor-rest
  --brand-Eyebrowbanner-borderColor-rest
  --brand-Eyebrowbanner-heading-fgColor
  --brand-Eyebrowbanner-subHeading-fgColor
  --brand-Eyebrowbanner-icon-background-default
  --brand-Eyebrowbanner-icon-background-blue
  --brand-Eyebrowbanner-icon-background-coral
  --brand-Eyebrowbanner-icon-background-green
  --brand-Eyebrowbanner-icon-background-gray
  --brand-Eyebrowbanner-icon-background-indigo
  --brand-Eyebrowbanner-icon-background-lemon
  --brand-Eyebrowbanner-icon-background-lime
  --brand-Eyebrowbanner-icon-background-orange
  --brand-Eyebrowbanner-icon-background-pink
  --brand-Eyebrowbanner-icon-background-purple
  --brand-Eyebrowbanner-icon-background-red
  --brand-Eyebrowbanner-icon-background-teal
  --brand-Eyebrowbanner-icon-background-yellow
  --brand-Eyebrowbanner-fgColor-default-start
  --brand-Eyebrowbanner-fgColor-default-middle
  --brand-Eyebrowbanner-fgColor-default-end
  --brand-Eyebrowbanner-fgColor-blue
  --brand-Eyebrowbanner-fgColor-blue-purple-start
  --brand-Eyebrowbanner-fgColor-blue-purple-end
  --brand-Eyebrowbanner-fgColor-coral
  --brand-Eyebrowbanner-fgColor-green
  --brand-Eyebrowbanner-fgColor-green-blue-start
  --brand-Eyebrowbanner-fgColor-green-blue-end
  --brand-Eyebrowbanner-fgColor-gray
  --brand-Eyebrowbanner-fgColor-indigo
  --brand-Eyebrowbanner-fgColor-lemon
  --brand-Eyebrowbanner-fgColor-lime
  --brand-Eyebrowbanner-fgColor-orange
  --brand-Eyebrowbanner-fgColor-pink
  --brand-Eyebrowbanner-fgColor-pink-blue-start
  --brand-Eyebrowbanner-fgColor-pink-blue-end
  --brand-Eyebrowbanner-fgColor-purple
  --brand-Eyebrowbanner-fgColor-purple-red-start
  --brand-Eyebrowbanner-fgColor-purple-red-end
  --brand-Eyebrowbanner-fgColor-red
  --brand-Eyebrowbanner-fgColor-red-orange-start
  --brand-Eyebrowbanner-fgColor-red-orange-end
  --brand-Eyebrowbanner-fgColor-teal
  --brand-Eyebrowbanner-fgColor-yellow
  ```

  :link: [Read the documentation for examples of this component](https://primer.style/brand/components/EyebrowBanner)

## 0.28.1

## 0.28.0

### Patch Changes

- [#457](https://github.com/primer/brand/pull/457) [`9ea0803`](https://github.com/primer/brand/commit/9ea08039caee4679b22d283013f4fb3beb48436c) Thanks [@joseph-lozano](https://github.com/joseph-lozano)! - Fixed issue with prose un-ordered lists in dark mode

- [#479](https://github.com/primer/brand/pull/479) [`1896326`](https://github.com/primer/brand/commit/1896326cd84137409b87c402addad9bc8ace9772) Thanks [@rezrah](https://github.com/rezrah)! - Increase tracking of 100 typographic position to improve readability

## 0.27.2

## 0.27.1

## 0.27.0

### Minor Changes

- [#428](https://github.com/primer/brand/pull/428) [`6141bff`](https://github.com/primer/brand/commit/6141bff7ea7354afc78b3d5f29c842e7f569bfe0) Thanks [@josepmartins](https://github.com/josepmartins)! - Removes old control border radius tokens

  ```diff
  -  --brand-control-border-radius
  -  --brand-control-large-borderRadius
  -  --brand-control-medium-borderRadius
  ```

  Modifies border radius scale values and adds new `xlarge` border radius option to the scale

  ```diff
  + --brand-borderRadius-small: 4px
  + --brand-borderRadius-medium: 8px
  + --brand-borderRadius-large: 16px
  + --brand-borderRadius-xlarge: 24px
  ```

- [#431](https://github.com/primer/brand/pull/431) [`2243ae4`](https://github.com/primer/brand/commit/2243ae4f651189e882ab5d7806f3132ca27c4de7) Thanks [@rezrah](https://github.com/rezrah)! - Fix erroneous `InlineLink` appearance on multiline.

  Removed the following design tokens:

  ```diff
  - --brand-InlineLink-transition-scale-start
  - --brand-InlineLink-transition-scale-end
  ```

## 0.26.0

### Patch Changes

- [#423](https://github.com/primer/brand/pull/423) [`9299f25`](https://github.com/primer/brand/commit/9299f25b722bb4f29f2f31e0614046bc387cc1c6) Thanks [@josepmartins](https://github.com/josepmartins)! - Add inner spacing values for RiverBreakout. Uses 64px in desktop, 48px in tablet and 40px in mobile.

  `--brand-RiverBreakout-spacing-inner`

## 0.25.0

### Minor Changes

- [#392](https://github.com/primer/brand/pull/392) [`6003ba5`](https://github.com/primer/brand/commit/6003ba572bbda10095d7998079483f8776cce4a5) Thanks [@langermank](https://github.com/langermank)! - - Update Button, TextInput, and Select size options

  - Update Button color variant designs for site refactor
  - Update `control` token sizing
  - Remove `Button` design tokens and replace with new options

  Tokens removed:

  - --brand-Button-background-base
  - --brand-Button-background-overlay
  - --brand-Button-background-disabled
  - --brand-Button-fg-primary-disabled
  - --brand-Button-fg-secondary-disabled
  - --brand-Button-shadow-primary-default
  - --brand-Button-shadow-primary-hover
  - --brand-Button-shadow-secondary-default
  - --brand-Button-shadow-secondary-hover
  - --brand-Button-shadow-subtle-hover
  - --brand-Button-shadow-focus
  - --brand-Button-background-base
  - --brand-Button-background-overlay
  - --brand-Button-background-disabled
  - --brand-Button-fg-primary-disabled
  - --brand-Button-fg-secondary-disabled
  - --brand-Button-shadow-primary-default
  - --brand-Button-shadow-primary-hover
  - --brand-Button-shadow-secondary-default
  - --brand-Button-shadow-secondary-hover
  - --brand-Button-shadow-subtle-hover
  - --brand-Button-shadow-focus

- [#410](https://github.com/primer/brand/pull/410) [`8933e19`](https://github.com/primer/brand/commit/8933e19c19b2bd244f446c6dbd8713f0be709b4e) Thanks [@rezrah](https://github.com/rezrah)! - Updated tokens for FAQ

  ```diff
  - --brand-FAQ-maxWidth;
  + --brand-FAQ-maxWidth-list
  ```

  New tokens:

  ```css
  --brand-FAQ-color-tabBg-selected
  ```

### Patch Changes

- [#416](https://github.com/primer/brand/pull/416) [`d36709d`](https://github.com/primer/brand/commit/d36709d170f3ffe0f81cf74f318b423aaaef1bcf) Thanks [@rezrah](https://github.com/rezrah)! - Added new design tokens for Accordion

  ```css
  --brand-Accordion-border-color-default
  --brand-Accordion-border-color-emphasis
  ```

## 0.24.0

### Minor Changes

- [#394](https://github.com/primer/brand/pull/394) [`c9029d4`](https://github.com/primer/brand/commit/c9029d4a69f7f0311c008a2af4b6124642145369) Thanks [@mperrotti](https://github.com/mperrotti)! - Adds RiverBreakout component and its supporting design tokens.

  Usage example:

  ```jsx
  <RiverBreakout>
    <RiverBreakout.A11yHeading>Accelerate workflows</RiverBreakout.A11yHeading>
    <RiverBreakout.Visual>
      <PlaceholderImage />
    </RiverBreakout.Visual>
    <RiverBreakout.Content
      trailingComponent={() => {
        ;<div>Trailing component</div>
      }}
    >
      <Text>
        Accelerate your workflows and scale your business fast with access to millions of open source projects on
        GitHub, the largest source code host.
      </Text>
      <Link href="#">Call to action</Link>
    </RiverBreakout.Content>
  </RiverBreakout>
  ```

  See the [Storybook](https://primer.style/brand/storybook/?path=/story/components-river-features--with-breakout)

## 0.23.0

## 0.22.0

### Minor Changes

- [#362](https://github.com/primer/brand/pull/362) [`db9e54d`](https://github.com/primer/brand/commit/db9e54da130fd33f6908847113d9a2b2a82ff41e) Thanks [@rezrah](https://github.com/rezrah)! - Added design tokens for the logo suite component

  ```css
  --brand-LogoSuite-color-logo-muted
  --brand-LogoSuite-color-logo-emphasis
  --brand-LogoSuite-logobar-marquee-gap
  --brand-LogoSuite-logobar-marquee-slow
  --brand-LogoSuite-logobar-marquee-default
  --brand-LogoSuite-logobar-rowGap
  --brand-LogoSuite-logobar-columnGap
  ```

### Patch Changes

- [#374](https://github.com/primer/brand/pull/374) [`52abf2f`](https://github.com/primer/brand/commit/52abf2fe33bb7b4a96f5f9340177e20b600c004b) Thanks [@josepmartins](https://github.com/josepmartins)! - Adjust dark mode color shade in icons (used in `Card` and `Pillar` components) and `Label` component.

## 0.21.0

### Patch Changes

- [#360](https://github.com/primer/brand/pull/360) [`d1ee031`](https://github.com/primer/brand/commit/d1ee0316662b92ca18ee32feba56233cdf4b42e0) Thanks [@rezrah](https://github.com/rezrah)! - Updated custom animation times and easing values across all components to leverage globally available values.

  Three new variables have been added to `@primer/brand-primitives`:

  - `--brand-animation-duration-fast`
  - `--brand-animation-duration-faster`
  - `--brand-animation-easing-glide`

  Example:

  ```diff
  - 0.3s cubic-bezier(0.16, 1, 0.3, 1)
  + var(--brand-animation-duration-fast) var(--brand-animation-easing-default)
  ```

- [#347](https://github.com/primer/brand/pull/347) [`6f8cd9d`](https://github.com/primer/brand/commit/6f8cd9d82abbe447871a78f175e52fad8b502aa4) Thanks [@rezrah](https://github.com/rezrah)! - Added new primitives for the box component

  ```css
  --brand-box-spacing-condensed
  --brand-box-spacing-normal
  --brand-box-spacing-spacious
  ```

## 0.20.1

### Patch Changes

- [#291](https://github.com/primer/brand/pull/291) [`6761ce7`](https://github.com/primer/brand/commit/6761ce70ade87e13691e74b0c5c19ed403732b66) Thanks [@rezrah](https://github.com/rezrah)! - Various security and stability updates.

  No changes to component API's or functionality.

- [#316](https://github.com/primer/brand/pull/316) [`ce31a43`](https://github.com/primer/brand/commit/ce31a4375400fdd7920685f6048de5b622e245d9) Thanks [@JoshBowdenConcepts](https://github.com/JoshBowdenConcepts)! - Added `Prose` component

  ```jsx
  <Prose
    html={`
      <h2>Prose Component</h2>
      <p>
        The Prose component renders native HTML elements with Primer Brand styling. Prose doesn't sanitize the input data. We recommend sanitizing the data before passing it into Prose. <a href="https://primer.style/brand/components/Prose">Learn more here.</a>
      </p>
  `}
  />
  ```

## 0.20.0

### Minor Changes

- [#276](https://github.com/primer/brand/pull/276) [`9e202d5`](https://github.com/primer/brand/commit/9e202d5eb92ffb1cbf591524c339bf4eae028ed5) Thanks [@rezrah](https://github.com/rezrah)! - Added design tokens for `animation`.

  ```css
  --brand-animation-variant-scaleInLeft-end
  --brand-animation-variant-scaleInLeft-start
  --brand-animation-variant-scaleInLeft-distance
  --brand-animation-variant-scaleInRight-end
  --brand-animation-variant-scaleInRight-start
  --brand-animation-variant-scaleInRight-distance
  --brand-animation-variant-scaleInTop-distance
  --brand-animation-variant-scaleIn-end
  --brand-animation-variant-scaleIn-start
  --brand-animation-variant-scaleInDown-end
  --brand-animation-variant-scaleInDown-start
  --brand-animation-variant-scaleInDown-distance
  --brand-animation-variant-scaleInUp-end
  --brand-animation-variant-scaleInUp-start
  --brand-animation-variant-scaleInUp-distance
  --brand-animation-variant-slideInRight-distance
  --brand-animation-variant-slideInLeft-distance
  --brand-animation-variant-slideInDown-distance
  --brand-animation-variant-slideInUp-distance
  --brand-animation-transition-default
  --brand-animation-easing-default
  --brand-animation-duration-extended
  --brand-animation-duration-default
  ```

## 0.19.0

### Patch Changes

- [#285](https://github.com/primer/brand/pull/285) [`02b1d46`](https://github.com/primer/brand/commit/02b1d46518f2de2dd05a8e5ebc548364ca7a8694) Thanks [@josepmartins](https://github.com/josepmartins)! - Update secondary Button border color in dark themes.

## 0.18.0

### Patch Changes

- [#273](https://github.com/primer/brand/pull/273) [`a226dc6`](https://github.com/primer/brand/commit/a226dc60c76ca0aa0c5d99a4c946fe2bd464c81d) Thanks [@TylerJDev](https://github.com/TylerJDev)! - Changes `Green-blue` and `Red-orange` variants in `Label` colors for improved color contrast:

  ```diff
  - --base-color-scale-green-4
  - --base-color-scale-red-4
  + --base-color-scale-green-5
  + --base-color-scale-red-5
  ```

  Adds high contrast mode support for `Label`

* [#236](https://github.com/primer/brand/pull/236) [`7502285`](https://github.com/primer/brand/commit/75022854417650ef54d166cf476e405910197adf) Thanks [@josepmartins](https://github.com/josepmartins)! - New and updated `River` spacing tokens aiming for a responsive logic in both `gap` and `padding` values of the main container.

  ```diff
  # Updated medium/large gap and margin on pro of a responsive logic (Small/Medium/Large sizes) and inner/outer spacing
  -  --brand-River-gap-column-medium: var(--base-size-32);
  -  --brand-River-gap-column-large: var(--base-size-48);
  +  --brand-River-spacing-inner: var(--base-size-24)/var(--base-size-36)/var(--base-size-48);
  -  --brand-River-layout-margin-vertical: var(--base-size-24);
  +  --brand-River-spacing-outer: var(--base-size-28)/var(--base-size-36)/var(--base-size-48);
  # Updated heading margin
  -  --brand-River-gap-heading-bottom: var(--base-size-8);
  +  --brand-River-heading-margin: var(--base-size-8);
  ```

## 0.17.1

### Patch Changes

- [#258](https://github.com/primer/brand/pull/258) [`d8ab2c9`](https://github.com/primer/brand/commit/d8ab2c9ba74579a98813e568927d792090f13a66) Thanks [@rezrah](https://github.com/rezrah)! - Add `brand` prefix to Grid component design tokens.

  ```diff
  - --grid-spacing-margin
  + --brand-Grid-spacing-margin
  ```

## 0.17.0

### Minor Changes

- [#237](https://github.com/primer/brand/pull/237) [`51e383d`](https://github.com/primer/brand/commit/51e383dd2ccd74bf9c79c3beaf64e99e0a01a0a5) Thanks [@rezrah](https://github.com/rezrah)! - Added `Grid`-specific design tokens.

  ```css
  --grid-spacing-margin
  --grid-spacing-row
  --grid-spacing-column-gap
  ```

## 0.16.1

## 0.16.0

### Minor Changes

- [#220](https://github.com/primer/brand/pull/220) [`d583547`](https://github.com/primer/brand/commit/d58354741fe1e678f030e086b9ba247a66767ba2) Thanks [@josepmartins](https://github.com/josepmartins)! - New `Label` component-specific tokens have been added to the `@primer/brand-primitives` package.

  ```css
      --brand-Label-color-default
      --brand-Label-color-blue
      --brand-Label-color-blue-purple-start
      --brand-Label-color-blue-purple-end
      --brand-Label-color-coral
      --brand-Label-color-green
      --brand-Label-color-green-blue-start
      --brand-Label-color-green-blue-end
      --brand-Label-color-gray
      --brand-Label-color-indigo
      --brand-Label-color-lemon
      --brand-Label-color-lime
      --brand-Label-color-orange
      --brand-Label-color-pink
      --brand-Label-color-pink-blue-start
      --brand-Label-color-pink-blue-end
      --brand-Label-color-purple
      --brand-Label-color-purple-red-start
      --brand-Label-color-purple-red-end
      --brand-Label-color-red
      --brand-Label-color-red-orange-start
      --brand-Label-color-red-orange-end
      --brand-Label-color-teal
      --brand-Label-color-yellow
  ```

## 0.15.1

## 0.15.0

### Minor Changes

- [#217](https://github.com/primer/brand/pull/217) [`cb892f8`](https://github.com/primer/brand/commit/cb892f8890ad22279ef1e25098e9df86f53a427d) Thanks [@rezrah](https://github.com/rezrah)! - New `ActionMenu` component-specific tokens have been added to the `@primer/brand-primitives` package.

  ```css
    --brand-ActionMenu-color-border-rest
    --brand-ActionMenu-color-border-hover
    --brand-ActionMenu-color-border-active
    --brand-ActionMenu-color-item-hover
    --brand-ActionMenu-color-scrollbar-thumb-bg
  ```

## 0.14.0

## 0.13.0

## 0.12.1

## 0.12.0

## 0.11.0

## 0.10.0

## 0.9.1

## 0.9.0

### Minor Changes

- [#143](https://github.com/primer/brand/pull/143) [`3affeda`](https://github.com/primer/brand/commit/3affedaea4c162664f7330a7898c47ced7d1a602) Thanks [@rezrah](https://github.com/rezrah)! - - Updating names and values for `accent`, `accordion` and `button` design tokens.

  ```diff
  - --brand-color-accent-fg
  + --brand-color-accent-primary
  ```

  ```diff
  - --brand-color-accent-emphasis
  + --brand-color-accent-secondary
  ```

  ```diff
  - --brand-color-accent-fg
  + --brand-color-accent-primary
  ```

  ```diff
  - --brand-color-accent-emphasis
  + --brand-color-accent-secondary
  ```

  ```diff
  - --brand-color-accent-subtle
  + --brand-color-accent-secondary
  ```

  ```diff
  - --brand-color-accent-muted
  + --brand-color-accent-primary
  ```

  ```diff
  - --brand-Accordion-toggle-color-start
  + --brand-Accordion-toggle-color-start
  ```

  ```diff
  - --brand-Accordion-toggle-color-end
  + --brand-Accordion-toggle-color-end
  ```

  ```diff
  - --brand-Accordion-toggle-color-start
  + --brand-Accordion-toggle-color-start
  ```

  ```diff
  - --brand-Accordion-toggle-color-end
  + --brand-Accordion-toggle-color-end
  ```

  ```diff
  - --brand-Button-background-base
  + --brand-Button-background-base
  ```

  ```diff
  - --brand-Button-shadow-default
  + --brand-Button-shadow-primary-default
  ```

  ```diff
  - --brand-Button-shadow-hover
  + --brand-Button-shadow-primary-hover
  ```

  ```diff
  - --brand-Button-background-base
  + --brand-Button-background-base
  ```

  ```diff
  - --brand-Button-shadow-default
  + --brand-Button-shadow-primary-default
  ```

  ```diff
  - --brand-Button-shadow-hover
  + --brand-Button-shadow-primary-hover
  ```

  - Button heights have been updated to match specifications in Figma.

## 0.8.0

### Minor Changes

- [#133](https://github.com/primer/brand/pull/133) [`0b43c0e`](https://github.com/primer/brand/commit/0b43c0e44f54738d7d54a2ee1d702927a9b40931) Thanks [@rezrah](https://github.com/rezrah)! - New `AnchorNav` component available

  Use `AnchorNav` to provide a sticky navigation bar for quick scrolling to and highlighting of different sections of the document.

  ```jsx
  <AnchorNav>
    <AnchorNav.Link href="#section-1">Section 1</AnchorNav.Link>
    <AnchorNav.Link href="#section-2">Section 2</AnchorNav.Link>
    <AnchorNav.Link href="#section-3">Section 3</AnchorNav.Link>
    <AnchorNav.Action href="/">Call to action</AnchorNav.Action>
  </AnchorNav>
  ```

  :link: [See the documentation for more details and usage examples.](https://primer.style/brand/components/AnchorNav)

## 0.7.2

### Patch Changes

- [#127](https://github.com/primer/brand/pull/127) [`c16551f`](https://github.com/primer/brand/commit/c16551f65bd1f2ceb62f9979c0ae909e58aed348) Thanks [@rezrah](https://github.com/rezrah)! - Improvements to Button appearance

  - added an inactive / disabled visual appearance to the Button, which it previously didn't have

  - added new design tokens to replace functional tokens and enable app-side customisation

  - updated focus styles from previously bespoke grey to the global focus tokens

## 0.7.1

## 0.7.0

## 0.6.0

### Minor Changes

- [#108](https://github.com/primer/brand/pull/108) [`ba4f102`](https://github.com/primer/brand/commit/ba4f102435cd1bc5d6061de8402b961e9d17b223) Thanks [@rezrah](https://github.com/rezrah)! - Token updates for SubdomainNavBar and ComparisonTable

  - Fixed incorrect token name in SubdomainNavBar

    ```diff
    - --brand-SubdomainNavBar-fg-overflow-default: var(--brand-color-fg-default);
    + --brand-SubdomainNavBar-fg-overflow-default: var(--brand-color-text-default);
    ```

  - Added new token for customizing the featured gradiend in ComparisonTable

    ```diff
    + --brand-ComparisonTable-featured-color-start;
    + --brand-ComparisonTable-featured-color-end;
    ```

## 0.5.3

## 0.5.2

### Patch Changes

- [#92](https://github.com/primer/brand/pull/92) [`fcef134`](https://github.com/primer/brand/commit/fcef1344f7c1af85691f931851a4dd98a0004099) Thanks [@rezrah](https://github.com/rezrah)! - No updates in this release.

  New package versions published to verify the release process.
