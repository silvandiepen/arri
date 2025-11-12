# RichTextEditor

A rich text editor component with markdown support and comprehensive formatting options.

## Import

```ts
import { RichTextEditor } from 'hukibs'
import 'hukibs/style.css'
```

## Usage

```vue
<RichTextEditor 
  v-model="content"
  label="Description"
  placeholder="Enter your description..."
  :features="['bold', 'italic', 'heading', 'link']"
/>
```

## Live Example

<Example>
  <RichTextEditor label="Basic Editor" placeholder="Start typing..." />
  <RichTextEditor label="Limited Features" :features="['bold', 'italic']" />
  <RichTextEditor label="Readonly" readonly value="This is readonly content" />
</Example>

## Props

- modelValue?: string - Editor content (markdown)
- placeholder?: string - Placeholder text
- label?: string - Input label
- required?: boolean - Required field indicator
- disabled?: boolean - Disable editing
- readonly?: boolean - Readonly mode
- error?: string - Error message
- height?: string - Editor height (default: '300px')
- maxHeight?: string - Maximum height (default: '500px')
- features?: RichTextFeature[] - Available features

## Features

Available formatting features:
- bold, italic, underline, strike, code
- heading, bulletList, orderedList, blockquote
- link, undo, redo

## Events

- update:modelValue - Emitted when content changes
- focus - Emitted when editor gains focus
- blur - Emitted when editor loses focus