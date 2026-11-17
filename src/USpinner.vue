<script setup lang="ts">
import { useComponentSize } from '@uilo/kit-config';
import { computed } from 'vue';

import type { Props } from './spinner.types';

const props = withDefaults(defineProps<Props>(), {
  label: '',
  variant: 'line',
});
const size = useComponentSize(
  {
    get size(): string | undefined {
      return typeof props.size === 'number' ? undefined : props.size;
    },
  },
  ['sm', 'md', 'lg'],
);
const pixelSize = computed(() => (typeof props.size === 'number' ? `${props.size}px` : undefined));
const colorStyle = computed(() =>
  props.color
    ? props.variant === 'point'
      ? { background: props.color }
      : { borderTopColor: props.color }
    : undefined,
);
</script>

<template>
  <span
    class="u-spinner"
    :class="[`u-spinner--${size}`, `u-spinner--${variant}`]"
    :style="[pixelSize ? { width: pixelSize, height: pixelSize } : undefined, colorStyle]"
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

<style scoped>
.u-spinner--point {
  position: relative;
  border: 0;
  background: var(--uilo-color-action-primary);
  animation: u-spinner-pulse 1s ease-in-out infinite;
}

.u-spinner--point::before,
.u-spinner--point::after {
  position: absolute;
  top: 0;
  width: 100%;
  height: 100%;
  content: '';
  background: inherit;
  border-radius: var(--uilo-radius-full);
  opacity: 0.5;
}

.u-spinner--point::before {
  left: calc(-1.5 * var(--uilo-space-2));
}

.u-spinner--point::after {
  left: calc(1.5 * var(--uilo-space-2));
}

@keyframes u-spinner-pulse {
  50% {
    opacity: 0.4;
  }
}

@media (prefers-reduced-motion: reduce) {
  .u-spinner--point {
    animation: none;
  }
}
</style>
