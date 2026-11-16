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
