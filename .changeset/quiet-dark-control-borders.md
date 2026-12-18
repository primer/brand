---
'@primer/brand-primitives': patch
'@primer/react-brand': patch
'@primer/brand-css': patch
---

Updated form control states in `TextInput`, `Select` and `Textarea` to match the latest designs.

- Default borders now use `--brand-color-border-default` in light mode. Dark mode uses `gray-3`, which meets 3:1 contrast against the control and surrounding canvas.
- Added a hover border colour, using the new `--brand-control-color-border-hover` token.
- Added a subtle error background, using the new `--brand-control-color-canvas-error` token.
- Updated the disabled border, background and text colours. The text colour changes in dark mode only.
- Fixed `TextInput` and `Textarea` ignoring `--brand-control-color-border-disabled`.
- Fixed a gap between the border and the background at the corners of `TextInput`, `Textarea` and `Select`, visible when the control has a tinted background.
