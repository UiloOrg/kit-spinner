# USpinner Spinner

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Indeterminate loading indicator.

- Category：Feedback
- Since：0.1.0

## Install

```bash
pnpm add @uilo/kit-spinner
```

Import styles：

```ts
import '@uilo/kit-spinner/style.css';
```

## Usage

```vue
<script setup lang="ts">
import { USpinner } from '@uilo/kit-spinner';
</script>

<template>
  <div class="example-row">
    <USpinner size="sm" />
    <USpinner />
    <USpinner size="lg" label="Downloading" />
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-4);
}
</style>
```

## API

### Props

| Prop       | Type     | Default  | Description       |
| ---------- | -------- | -------- | ----------------- |
| `size?`    | `'sm'    | 'md'     | 'lg'              | number` | `'md'` | Size. |
| `variant?` | `'line'  | 'point'` | `'line'`          | —       |
| `color?`   | `string` | `—`      | —                 |
| `label?`   | `string` | `''`     | Accessible label. |

## Examples

- `BasicDemo.en-US.vue`: Basic usage
- `FeaturesDemo.en-US.vue`: Variants and color
