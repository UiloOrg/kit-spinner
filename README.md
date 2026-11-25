# USpinner Spinner

English | [简体中文](https://github.com/UiloOrg/kit-spinner/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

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
    <section class="demo-item">
      <h3 class="demo-item__title">Small size</h3>
      <USpinner size="sm" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Basic spinner</h3>
      <USpinner />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">With text</h3>
      <USpinner size="lg" label="Downloading" />
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-4);
}

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 100%;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

## Examples

- `BasicDemo.en-US.vue`: Basic usage
- `FeaturesDemo.en-US.vue`: Color and variant

## API

### Props

| Prop       | Type                             | Default  | Description       |
| ---------- | -------------------------------- | -------- | ----------------- |
| `size?`    | `'sm' \| 'md' \| 'lg' \| number` | `'md'`   | Size.             |
| `variant?` | `'line' \| 'point'`              | `'line'` | —                 |
| `color?`   | `string`                         | `—`      | —                 |
| `label?`   | `string`                         | `''`     | Accessible label. |

### Exposed API

| Method | Type                  | Description |
| ------ | --------------------- | ----------- |
| `root` | `HTMLElement \| null` | —           |
