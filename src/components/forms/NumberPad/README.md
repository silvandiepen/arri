# NumberPad

A numeric keypad component with customizable layout and functionality.

## Import

```ts
import { NumberPad } from 'hukibs'
import 'hukibs/style.css'
```

## Usage

```vue
<NumberPad 
  @number="onNumberClick"
  @clear="onClear"
  @submit="onSubmit"
  :show-clear="true"
  :show-submit="true"
/>
```

## Live Example

<Example>
  <NumberPad @number="num => console.log(num)" />
  <NumberPad size="small" @number="num => console.log(num)" />
  <NumberPad variant="rounded" @number="num => console.log(num)" />
</Example>

## Props

- showClear?: boolean - Show clear/backspace button (default: true)
- showSubmit?: boolean - Show submit/confirm button (default: true)
- disabled?: boolean - Disable all buttons
- disableClear?: boolean - Disable only clear button
- disableSubmit?: boolean - Disable only submit button
- shuffle?: boolean - Shuffle numbers randomly
- size?: 'small' | 'medium' | 'large' - Size variant (default: medium)
- variant?: 'default' | 'compact' | 'rounded' | 'flat' - Visual variant (default: default)
- clearIcon?: Icons | string - Icon for clear button
- submitIcon?: Icons | string - Icon for submit button

## Events

- number - Emitted when a number is clicked
- clear - Emitted when clear button is clicked
- submit - Emitted when submit button is clicked