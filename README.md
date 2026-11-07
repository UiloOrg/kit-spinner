# USpinner 加载指示

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

不确定进度的加载指示。

- 分类：反馈
- 起始版本：0.1.0
- 文档：[spinner](../../../docs/components/spinner.md)

## 安装

```bash
pnpm add @uilo/kit-spinner
```

按需引入样式：

```ts
import '@uilo/kit-spinner/style.css';
```

## 使用

```vue
<script setup lang="ts">
import { USpinner } from '@uilo/kit-spinner';
</script>

<template>
  <div class="example-row">
    <USpinner size="sm" />
    <USpinner />
    <USpinner size="lg" label="正在下载" />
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

### 属性

| 属性     | 类型     | 默认值 | 说明         |
| -------- | -------- | ------ | ------------ |
| `size?`  | `'sm'    | 'md'   | 'lg'`        | `'md'` | 尺寸。 |
| `label?` | `string` | `''`   | 无障碍标签。 |

## 示例

- `BasicDemo.vue`：基础用法
