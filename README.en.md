# USpinner Spinner

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Indeterminate loading indicator.

- Category：Feedback
- Since：0.1.0
- Repository：[UiloOrg/kit-spinner](https://github.com/UiloOrg/kit-spinner)

## Install

```bash
pnpm add @uilo/kit-spinner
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

## Examples

- `BasicDemo.en-US.vue`: Basic usage

## API

### Props

| Prop       | Type     | Default  | Description       |
| ---------- | -------- | -------- | ----------------- |
| `size?`    | `'sm'    | 'md'     | 'lg'              | number` | `'md'` | Size. |
| `variant?` | `'line'  | 'point'` | `'line'`          | —       |
| `color?`   | `string` | `—`      | —                 |
| `label?`   | `string` | `''`     | Accessible label. |
