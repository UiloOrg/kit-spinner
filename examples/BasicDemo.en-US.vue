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
