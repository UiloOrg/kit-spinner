<script setup lang="ts">
import { USpinner } from '@uilo/kit-spinner';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">小尺寸</h3>
      <USpinner size="sm" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">基础指示</h3>
      <USpinner />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">带文案</h3>
      <USpinner size="lg" label="正在下载" />
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(var(--uilo-size-160), 100%), 1fr));
  gap: var(--uilo-space-4);
}

.demo-item {
  display: grid;
  justify-items: start;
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
