# @primer/brand-css

## 0.83.1

### Patch Changes

- [#1550](https://github.com/primer/brand/pull/1550) [`18d81c8`](https://github.com/primer/brand/commit/18d81c83875b50eff67fbe864f6345a76b01a6c6) Thanks [@rezrah](https://github.com/rezrah)! - `Avatar` no longer shrinks inside flex layouts. It maintains its height and width.

- [#1550](https://github.com/primer/brand/pull/1550) [`18d81c8`](https://github.com/primer/brand/commit/18d81c83875b50eff67fbe864f6345a76b01a6c6) Thanks [@rezrah](https://github.com/rezrah)! - Added `--brand-Card-focus-borderRadius` and `--brand-Card-minimal-focus-offset` tokens to customize the `Card` focus outline. Cards inside `GridlineGroup` now show square focus outlines that align with the gridlines.

- [#1556](https://github.com/primer/brand/pull/1556) [`d00ead5`](https://github.com/primer/brand/commit/d00ead5b08f6c54c9f47df8a4b1059f8bbfa9ff4) Thanks [@rezrah](https://github.com/rezrah)! - Fixed `SubdomainNavBar` so its content is centered at a maximum width of 1280px when `fullWidth` is `false`.

- [#1550](https://github.com/primer/brand/pull/1550) [`18d81c8`](https://github.com/primer/brand/commit/18d81c83875b50eff67fbe864f6345a76b01a6c6) Thanks [@rezrah](https://github.com/rezrah)! - Updated `CTABanner` default block padding. It now applies `56px` vertically on narrow viewports, `72px` on medium (tablet), and `88px` on wide (desktop).
  Default inline padding on wide viewports changes from `64px` to `60px`.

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

- [#1543](https://github.com/primer/brand/pull/1543) [`cc24769`](https://github.com/primer/brand/commit/cc24769d68040ffbf4992b81e7870c6ec949449c) Thanks [@rezrah](https://github.com/rezrah)! - - Visual refresh to `Prose`. Applies broad design changes from typography and spacing to code blocks, images and tables. Existing props and supported HTML elements remain unchanged.

  - ⚠️ Breaking change: Editorial width now defaults to `62ch` and uses `--brand-Prose-editorial-lineLength` instead of `--brand-Prose-lineLength`, which still controls the default variant.

  - ⚠️ Breaking change: Removed `--brand-Prose-code-bgColor` and `--brand-Prose-unorderedList-imageUrl`. Code backgrounds use `--brand-color-canvas-subtle` and Lists now use disc markers.

  - `--brand-Prose-blockquote-spacing` still controls default blockquotes, but not editorial blockquotes.

### Patch Changes

- [#1548](https://github.com/primer/brand/pull/1548) [`0ac4d18`](https://github.com/primer/brand/commit/0ac4d184cf693a4cf29f8453cc06deb1cf798404) Thanks [@rezrah](https://github.com/rezrah)! - Reduced inline height of `Token`.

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

- [#1545](https://github.com/primer/brand/pull/1545) [`5635923`](https://github.com/primer/brand/commit/563592329f8479afe9693242aae7f25e8dcc1c5f) Thanks [@rezrah](https://github.com/rezrah)! - `SubNav` now automatically shows the current page's label in the narrow menu toggle, including when there is no subheading. Labels that wrap are hidden however, leaving an arrow-only toggle.

  Desktop dropdown menus now inherit the surrounding color mode instead of always using light mode.

- [#1538](https://github.com/primer/brand/pull/1538) [`9bf6b7b`](https://github.com/primer/brand/commit/9bf6b7b0111c32fae04cc7975673288af4267e3a) Thanks [@rezrah](https://github.com/rezrah)! - Updated the active underline in the `Tabs` underline variant to green to match changes in `AnchorNav`.

## 0.82.0

### Minor Changes

- [#1377](https://github.com/primer/brand/pull/1377) [`1523084`](https://github.com/primer/brand/commit/1523084eb18ea4a7773b8b346585d9ec316c8380) Thanks [@danielguillan](https://github.com/danielguillan)! - Improves `PricingOptions` layouts across desktop, tablet, and mobile:

  - Renders labels inside their corresponding items.
  - Highlights only items with labels.
  - Refines borders, dividers, and spacing across pricing layouts.
  - Adds `hasGridLines` to continue the outer side borders through the label row in gridline layouts.
  - **Breaking:** `PricingOptions.ActionsMessage` no longer renders a background or border.
  - **Breaking:** Removes `PricingOptions.testIds.labelRow` because the shared wrapper for all labels no longer exists. Use `PricingOptions.testIds.label` within the corresponding item instead.
  - **Breaking for `@primer/brand-css` consumers:** Move each label cell inside its corresponding `.PricingOptions__item`. The shared `.PricingOptions__labels` wrapper is no longer rendered.

### Patch Changes

- [#1541](https://github.com/primer/brand/pull/1541) [`c905f88`](https://github.com/primer/brand/commit/c905f88e6c18eb2bc4845432674ef53a04b44752) Thanks [@rezrah](https://github.com/rezrah)! - Updated `CTABanner` content spacing, including increasing the gap between headings and buttons when the description is excluded. Spacing across other combinations have also changed to match revised designs.

## 0.81.1

### Patch Changes

- [#1535](https://github.com/primer/brand/pull/1535) [`4f8a804`](https://github.com/primer/brand/commit/4f8a8047d3537a5ba41cccb9623ad15619312ce2) Thanks [@rezrah](https://github.com/rezrah)! - Fixed `ActionMenu` missing border in `subtle` variants drop down control.

- [#1521](https://github.com/primer/brand/pull/1521) [`0332ac7`](https://github.com/primer/brand/commit/0332ac7164ab13defa66414bc907d57a5fdb889a) Thanks [@janmaarten-a11y](https://github.com/janmaarten-a11y)! - Improve `ToggleSwitch` state clarity with optional On/Off labels and stronger border and thumb contrast.

## 0.81.0

### Patch Changes

- [#1522](https://github.com/primer/brand/pull/1522) [`53faca0`](https://github.com/primer/brand/commit/53faca0b926e322dc037f953ecf1a1534767b9dd) Thanks [@danielguillan](https://github.com/danielguillan)! - Kept the first-column heading in `ComparisonTable` visible in narrow layouts.

- [#1522](https://github.com/primer/brand/pull/1522) [`53faca0`](https://github.com/primer/brand/commit/53faca0b926e322dc037f953ecf1a1534767b9dd) Thanks [@danielguillan](https://github.com/danielguillan)! - Fixed `MediaPlaylist` keyboard focus outlines being clipped by the playlist's overflow containers.

- [#1522](https://github.com/primer/brand/pull/1522) [`53faca0`](https://github.com/primer/brand/commit/53faca0b926e322dc037f953ecf1a1534767b9dd) Thanks [@danielguillan](https://github.com/danielguillan)! - Fixed `MinimalFooter` social links overflowing narrow layouts by allowing them to wrap.

- [#1519](https://github.com/primer/brand/pull/1519) [`e19919a`](https://github.com/primer/brand/commit/e19919aadfe4cbb94f9ec7e8d901193303166c69) Thanks [@danielguillan](https://github.com/danielguillan)! - Fix duplicate `LogoSuite` links and prevent pointer clicks from resetting the marquee.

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

- [#1504](https://github.com/primer/brand/pull/1504) [`066019e`](https://github.com/primer/brand/commit/066019e8cd6cbceb0f5ad51f91ed080c7ab59d5e) Thanks [@rezrah](https://github.com/rezrah)! - Removed gradient quote-mark colors from `Testimonial`.

  - Please replace `blue-purple`, `green-blue`, `pink-blue`, `purple-red`, and `red-orange` with a solid `quoteMarkColor`, or omit the prop to use green.
  - Retired values will fall back to solid green.

### Patch Changes

- [#1499](https://github.com/primer/brand/pull/1499) [`cf99b08`](https://github.com/primer/brand/commit/cf99b0887ce136f8e6624434a9cf5c7da979a5dc) Thanks [@rezrah](https://github.com/rezrah)! - `LogoSuite` updates:

  - `LogoSuite.Logobar` logos rendered as links now retain their full colors.
  - `LogoSuite` now supports a `gridline` version.

- [#1508](https://github.com/primer/brand/pull/1508) [`c309493`](https://github.com/primer/brand/commit/c309493bb3fdfc70e8db9b1f996f2b225fdb6d20) Thanks [@danielguillan](https://github.com/danielguillan)! - Fix cell alignment and sticky header gutters in `FeatureComparisonTable`.

## 0.79.0

## 0.78.0

## 0.77.0

## 0.76.0

## 0.75.1

## 0.75.0

### Patch Changes

- [#1462](https://github.com/primer/brand/pull/1462) [`7080a2b`](https://github.com/primer/brand/commit/7080a2b92947b9dfc5ac8973a928e988ec922c13) Thanks [@rezrah](https://github.com/rezrah)! - Updated CSS compilation dependencies to their latest compatible minor and patch versions.

## 0.74.0

## 0.73.0

## 0.72.0

### Minor Changes

- [#1413](https://github.com/primer/brand/pull/1413) [`6288e69`](https://github.com/primer/brand/commit/6288e690492fc779819e65013f9a5b61bbf2b3b6) Thanks [@rezrah](https://github.com/rezrah)! - ⚠️ Breaking change to `Hero.Image` and `Hero.Video` ⚠️

  Previously combined `padding` and `position` semantics have been separated.

  The `position` prop will now only control layout and positioning relative to the content. It accepts `block-end`, `inline-start`, or `inline-end`.

  ```diff
  -<Hero.Image position="block-end-padded" src="image.jpg" alt="" />
  +<Hero.Image position="block-end" padding="all" src="image.jpg" alt="" />
  ```

- [#1413](https://github.com/primer/brand/pull/1413) [`6288e69`](https://github.com/primer/brand/commit/6288e690492fc779819e65013f9a5b61bbf2b3b6) Thanks [@rezrah](https://github.com/rezrah)! - Added opt-in `position` and `padding` controls to `River.Visual` media in the `gridline` variant.

  🔗 Storybook examples:

  - [Center position](https://stunning-chainsaw-j82glqz.pages.github.io/brand/storybook/?path=/story/components-river-features-gridline-variants--grid-line-visual-position-center)
  - [Block-end position](https://stunning-chainsaw-j82glqz.pages.github.io/brand/storybook/?path=/story/components-river-features-gridline-variants--grid-line-visual-position-block-end)
  - [Block-end inline-start position](https://stunning-chainsaw-j82glqz.pages.github.io/brand/storybook/?path=/story/components-river-features-gridline-variants--grid-line-visual-position-block-end-inline-start)
  - [Block-end inline-end position](https://stunning-chainsaw-j82glqz.pages.github.io/brand/storybook/?path=/story/components-river-features-gridline-variants--grid-line-visual-position-block-end-inline-end)
  - [No padding](https://stunning-chainsaw-j82glqz.pages.github.io/brand/storybook/?path=/story/components-river-features-gridline-variants--grid-line-visual-padding-none)
  - [Padding on all sides](https://stunning-chainsaw-j82glqz.pages.github.io/brand/storybook/?path=/story/components-river-features-gridline-variants--grid-line-visual-padding-all)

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

- [#1363](https://github.com/primer/brand/pull/1363) [`f3a70ed`](https://github.com/primer/brand/commit/f3a70ed8e2a160ccb4129e4ef21ecaf34ed113e8) Thanks [@rezrah](https://github.com/rezrah)! - - Updated the `Accordion` toggle indicator to use the `TriangleDownIcon` octicon, which rotates anti-clockwise between its open and closed states.

  - Improved `Accordion` content open and close animation so items transition using measured content height.

  - Added a `disableAnimation` prop to `Accordion` now that it includes a default animation, which may not be applicable in all use-cases.

  - Updated `Accordion` to close immediately when reduced motion is preferred.

- [#1363](https://github.com/primer/brand/pull/1363) [`f3a70ed`](https://github.com/primer/brand/commit/f3a70ed8e2a160ccb4129e4ef21ecaf34ed113e8) Thanks [@rezrah](https://github.com/rezrah)! - Adjusted the `Card.Heading` bottom spacing from `20px` to `12px`.

- [#1363](https://github.com/primer/brand/pull/1363) [`f3a70ed`](https://github.com/primer/brand/commit/f3a70ed8e2a160ccb4129e4ef21ecaf34ed113e8) Thanks [@rezrah](https://github.com/rezrah)! - Adjusted the `Hero` action group top spacing from `32px` to `28px` and the expressive trailing content top spacing from `32px` to `20px` on wider viewports.

- [#1363](https://github.com/primer/brand/pull/1363) [`f3a70ed`](https://github.com/primer/brand/commit/f3a70ed8e2a160ccb4129e4ef21ecaf34ed113e8) Thanks [@rezrah](https://github.com/rezrah)! - Updated the `LogoSuite` control hover color in light mode from `gray-2` to `gray-1`.

- [#1363](https://github.com/primer/brand/pull/1363) [`f3a70ed`](https://github.com/primer/brand/commit/f3a70ed8e2a160ccb4129e4ef21ecaf34ed113e8) Thanks [@rezrah](https://github.com/rezrah)! - Updated `Tabs` item typography from text size `100` to `200`.

- [#1363](https://github.com/primer/brand/pull/1363) [`f3a70ed`](https://github.com/primer/brand/commit/f3a70ed8e2a160ccb4129e4ef21ecaf34ed113e8) Thanks [@rezrah](https://github.com/rezrah)! - Added `TextCursorAnimation` cursor color tokens. The light mode cursor color now uses `--base-color-scale-green-6`, while dark mode preserves the existing accent color.

## 0.68.0

### Minor Changes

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

- [#1359](https://github.com/primer/brand/pull/1359) [`9c900e9`](https://github.com/primer/brand/commit/9c900e902b5cd9800ef083457d206490aefdb24a) Thanks [@rezrah](https://github.com/rezrah)! - Adjusted the `Hero.Label` bottom spacing from `16px` to `14px`.

- [#1359](https://github.com/primer/brand/pull/1359) [`9c900e9`](https://github.com/primer/brand/commit/9c900e902b5cd9800ef083457d206490aefdb24a) Thanks [@rezrah](https://github.com/rezrah)! - Updated `Icon` with `hasBackground` to use a 12px border radius.

- [#1359](https://github.com/primer/brand/pull/1359) [`9c900e9`](https://github.com/primer/brand/commit/9c900e902b5cd9800ef083457d206490aefdb24a) Thanks [@rezrah](https://github.com/rezrah)! - Updated `Checkbox` and `Radio` checked, indeterminate, disabled, and hover state styling to match the latest design treatment.

  Form controls now use a dedicated focus color token, with blue-6 in light mode and blue-2 in dark mode.

  Updated form validation icon alignment and success color treatment.

  The checkmark animation now uses the checked foreground color from the start instead of flashing the focus color first.

- [#1359](https://github.com/primer/brand/pull/1359) [`9c900e9`](https://github.com/primer/brand/commit/9c900e902b5cd9800ef083457d206490aefdb24a) Thanks [@rezrah](https://github.com/rezrah)! - Updated the `LogoSuite` gridline expressive layout to use slightly larger tablet logobar spacing, improving alignment with the overview template design.

  Set `LogoSuite` mobile logo sizing to 32px, matching the tablet presentation and improving consistency across smaller viewports.

  Updated the `LogoSuite` expressive gridline variant on tablet layouts to use fixed 91px inline edge spacing instead of a max-width cap.

## 0.67.0

## 0.66.0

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

## 0.64.0

## 0.63.0

## 0.62.0

### Minor Changes

- [#1225](https://github.com/primer/brand/pull/1225) [`a1caad6`](https://github.com/primer/brand/commit/a1caad612df348cfa657b844b94e33ab8f869791) Thanks [@rezrah](https://github.com/rezrah)! - **Breaking change:** Minimum Node.js version is now v24 (LTS)

  If you're using an older version, please upgrade to Node.js 24 LTS before updating to this release.

## 0.61.1

## 0.61.0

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

## 0.56.3

## 0.56.2

## 0.56.1

## 0.56.0

### Minor Changes

- [#924](https://github.com/primer/brand/pull/924) [`9e860a1`](https://github.com/primer/brand/commit/9e860a17ed2d6aa9e4cc5c9ba9bc04da72730852) Thanks [@rezrah](https://github.com/rezrah)! - New CSS-only package available for Primer Brand components
