<script setup lang="ts">
import { useComponentSize } from '@uilo/kit-config';

import type { Props } from './spinner.types';

const props = withDefaults(defineProps<Props>(), {
  label: '',
});
const size = useComponentSize(props, ['sm', 'md', 'lg']);
</script>

<template>
  <span
    class="u-spinner"
    :class="`u-spinner--${size}`"
    role="status"
    v-bind="label ? { 'aria-label': label } : {}"
  />
</template>

<style scoped>
.u-spinner {
  display: inline-block;
  border: 2px solid var(--uilo-color-border-strong);
  border-top-color: var(--uilo-color-action-primary);
  border-radius: var(--uilo-radius-full);
  animation: u-spinner-rotate var(--uilo-duration-slow) linear infinite;
}

.u-spinner--sm {
  width: 14px;
  height: 14px;
}

.u-spinner--md {
  width: 20px;
  height: 20px;
}

.u-spinner--lg {
  width: 28px;
  height: 28px;
  border-width: 3px;
}

@keyframes u-spinner-rotate {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .u-spinner {
    animation-duration: 1.5s;
  }
}
</style>
