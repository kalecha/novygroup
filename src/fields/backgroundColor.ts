import type { Field } from 'payload'

export const backgroundColorField: Field = {
  name: 'backgroundColor',
  type: 'select',
  defaultValue: 'black',
  label: 'Section Background Color',
  options: [
    { label: 'Alecha Black (#0A0A0A) - Default Dark', value: 'black' },
    { label: 'Deep Charcoal (#1C1C1C) - Dark Surface', value: 'charcoal' },
    { label: 'Warm Cream (#FFF4EC) - Light Accent', value: 'cream' },
    { label: 'Pure White (#FFFFFF) - Clean Light', value: 'white' },
    { label: 'Alecha Orange (#E85400) - Kinetic Accent', value: 'orange' },
  ],
}

