# ColorPickerPopup

A popup-style color picker that opens a color selection dialog when clicked.

## Import

```ts
import { ColorPickerPopup } from 'hukibs'
import 'hukibs/style.css'
```

## Usage

```vue
<ColorPickerPopup 
  v-model="selectedColor" 
  placeholder="Select a color"
  :colors="['primary', 'secondary', 'accent']"
/>
```

## Live Example

<Example>
  <ColorPickerPopup placeholder="Choose Theme Color" />
  <ColorPickerPopup placeholder="Limited Colors" :colors="['primary', 'secondary', 'success', 'error']" />
  <ColorPickerPopup placeholder="Disabled" disabled />
</Example>

## Props

- modelValue?: Colors - Currently selected color
- colors?: Colors[] - Available color options
- placeholder?: string - Placeholder text
- size?: 'small' | 'medium' | 'large' - Component size

## Events

- update:modelValue - Emitted when color is selected