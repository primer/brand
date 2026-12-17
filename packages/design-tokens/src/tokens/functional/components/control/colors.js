module.exports = {
  control: {
    color: {
      border: {
        default: {
          value: 'var(--brand-color-border-default)',
          dark: 'var(--brand-color-border-default)',
        },
        hover: {
          value: 'var(--base-color-scale-gray-7)',
          dark: 'var(--base-color-scale-gray-2)',
        },
        disabled: {
          value: 'var(--brand-color-border-default)',
          dark: 'var(--brand-color-border-default)',
        },
      },
      canvas: {
        disabled: {
          value: 'var(--brand-color-canvas-subtle)',
          dark: 'var(--base-color-scale-gray-7)',
        },
        error: {
          value: 'color-mix(in srgb, #cf222e 7.84%, var(--brand-color-canvas-default))',
          dark: 'color-mix(in srgb, #cf222e 7.84%, var(--brand-color-canvas-default))',
        },
      },
      fg: {
        default: {
          value: 'var(--brand-color-text-default)',
          dark: 'var(--brand-color-text-default)',
        },
        disabled: {
          value: 'var(--base-color-scale-gray-4)',
          dark: 'var(--base-color-scale-gray-2)',
        },
      },
      focus: {
        value: 'var(--base-color-scale-blue-6)',
        dark: 'var(--base-color-scale-blue-2)',
      },
      validation: {
        error: {
          value: 'var(--base-color-scale-red-6)',
          dark: 'var(--base-color-scale-red-2)',
        },
      },
    },
    checkbox: {
      bg: {
        default: {
          value: 'var(--base-color-scale-white-0)',
          dark: 'var(--base-color-scale-gray-7)',
        },
        hover: {
          value: 'var(--brand-color-canvas-subtle)',
          dark: 'var(--brand-color-canvas-subtle)',
        },
        checked: {
          value: 'var(--base-color-scale-green-6)',
          dark: 'var(--base-color-scale-green-5)',
        },
        'checked-hover': {
          value: 'color-mix(in srgb, var(--brand-color-text-emphasized), #000 26%)',
          dark: '#309A4D', // var(--base-color-scale-green-5) + #fff at 16% opacity
        },
        indeterminate: {
          value: 'var(--base-color-scale-green-6)',
          dark: 'var(--base-color-scale-green-5)',
        },
        'indeterminate-hover': {
          value: 'color-mix(in srgb, var(--brand-color-text-emphasized), #000 26%)',
          dark: '#309A4D', // var(--base-color-scale-green-5) + #fff at 16% opacity
        },
        'checked-disabled': {
          value: 'color-mix(in srgb, var(--base-color-scale-green-6), #fff 65%)',
          dark: 'color-mix(in srgb, var(--base-color-scale-green-6), #000 35%)',
        },
      },
      fg: {
        checked: {
          value: 'var(--base-color-scale-white-0)',
          dark: 'var(--base-color-scale-white-0)',
        },
        'checked-disabled': {
          value: 'var(--base-color-scale-white-0)',
          dark: 'color-mix(in srgb, var(--base-color-scale-green-5), #000 20%)',
        },
      },
      border: {
        default: {
          value: 'var(--base-color-scale-gray-4)',
          dark: 'var(--base-color-scale-gray-4)',
        },
        hover: {
          value: 'var(--base-color-scale-gray-4)',
          dark: 'var(--base-color-scale-gray-5)',
        },
        checked: {
          value: 'var(--base-color-scale-green-6)',
          dark: '#077726', // computed value
        },
        'checked-hover': {
          value: 'var(--brand-color-text-emphasized)',
          dark: 'rgba(0, 0, 0, 0.12)',
        },
        indeterminate: {
          value: 'var(--base-color-scale-green-6)',
          dark: '#077726', // computed value
        },
        'indeterminate-hover': {
          value: 'var(--brand-color-text-emphasized)',
          dark: 'rgba(0, 0, 0, 0.12)',
        },
        'checked-disabled': {
          value: 'color-mix(in srgb, var(--base-color-scale-green-6), #fff 65%)',
          dark: 'color-mix(in srgb, var(--base-color-scale-green-6), #000 35%)',
        },
        'unchecked-disabled': {
          value: 'var(--base-color-scale-gray-1)',
          dark: 'var(--base-color-scale-gray-5)',
        },
      },
    },
    radio: {
      bg: {
        default: {
          value: 'var(--base-color-scale-white-0)',
          dark: 'var(--base-color-scale-black-0)',
        },
        hover: {
          value: 'var(--brand-color-canvas-subtle)',
          dark: 'var(--brand-color-canvas-subtle)',
        },
        checked: {
          value: 'var(--base-color-scale-white-0)',
          dark: 'var(--base-color-scale-black-0)',
        },
        'checked-hover': {
          value: 'var(--brand-color-canvas-subtle)',
          dark: 'var(--brand-color-canvas-subtle)',
        },
        disabled: {
          value: 'var(--brand-color-canvas-default)',
          dark: 'var(--brand-color-canvas-default)',
        },
      },
      border: {
        default: {
          value: 'var(--brand-control-color-border-default)',
          dark: 'var(--base-color-scale-gray-4)',
        },
        hover: {
          value: 'var(--base-color-scale-gray-4)',
          dark: 'var(--base-color-scale-gray-5)',
        },
        checked: {
          value: 'var(--brand-control-color-border-default)',
          dark: 'var(--base-color-scale-gray-4)',
        },
        'checked-hover': {
          value: 'var(--brand-control-color-border-default)',
          dark: 'var(--base-color-scale-gray-4)',
        },
        disabled: {
          value: 'var(--base-color-scale-gray-4)',
          dark: 'var(--base-color-scale-gray-5)',
        },
      },
      dot: {
        default: {
          value: 'var(--base-color-scale-black-0)',
          dark: 'var(--base-color-scale-white-0)',
        },
        checked: {
          value: 'var(--base-color-scale-green-6)',
          dark: 'var(--base-color-scale-green-5)',
        },
        'checked-hover': {
          value: 'color-mix(in srgb, var(--brand-color-text-emphasized), #000 26%)',
          dark: '#309A4D', // var(--base-color-scale-green-5) + #fff at 16% opacity
        },
      },
    },
  },
}
