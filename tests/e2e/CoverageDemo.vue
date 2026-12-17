<script setup lang="ts">
import { USpinner } from '@uilo/kit-spinner';
</script>

<template>
  <section id="coverage-spinner">
    <USpinner id="coverage-spinner-line" :size="24" label="线形自定义尺寸" />
    <USpinner
      id="coverage-spinner-point"
      variant="point"
      :size="20"
      color="var(--uilo-color-state-success)"
      label="点状自定义尺寸"
    />
    <USpinner
      id="coverage-spinner-colored"
      :size="24"
      color="var(--uilo-color-state-danger)"
      label="线形自定义颜色"
    />
  </section>
</template>
