<script lang="ts">
/** 加载指示属性。 */
export interface Props {
  /**
   * 尺寸档位或像素值。
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'lg' | number;
  /**
   * 形态：环形或三点。
   * @default 'line'
   */
  variant?: 'line' | 'point';
  /** 颜色；仅接受 `--uilo-*` token 变量。 */
  color?: string;
  /**
   * 无障碍标签。
   * @default ''
   */
  label?: string;
}

/** 加载指示暴露。 */
export interface Expose {
  /** 根元素。 */
  root: HTMLElement | null;
}
</script>

<script setup lang="ts">
import { useComponentSize, useUiloLocale, useComponentProps } from '@uilo/kit-config';
import { px } from '@uilo/kit-unit';
import { computed, ref } from 'vue';

const rawProps = withDefaults(defineProps<Props>(), {
  label: '',
  variant: 'line',
});
const props = useComponentProps('USpinner', rawProps);
const { locale } = useUiloLocale();
const accessibleLabel = computed(() => props.label || locale.value.common.loading);
const resolvedSize = useComponentSize(
  {
    get size(): string | undefined {
      return typeof props.size === 'number' ? undefined : props.size;
    },
  },
  ['sm', 'md', 'lg'],
  'USpinner',
);
const pixelSize = computed(() => (typeof props.size === 'number' ? px(props.size) : undefined));
const sizeStyle = computed(() => {
  if (!pixelSize.value) return undefined;
  return props.variant === 'point'
    ? ({ '--u-spinner-dot': pixelSize.value } as Record<string, string>)
    : { width: pixelSize.value, height: pixelSize.value };
});
const rootEl = ref<HTMLElement | null>(null);
const colorStyle = computed(() =>
  props.color
    ? props.variant === 'point'
      ? { color: props.color }
      : { borderTopColor: props.color }
    : undefined,
);

defineExpose({ root: rootEl });
</script>

<template>
  <span
    ref="rootEl"
    class="u-spinner"
    :class="[`u-spinner--${resolvedSize}`, `u-spinner--${variant}`]"
    :style="[sizeStyle, colorStyle]"
    role="status"
    aria-live="polite"
    aria-busy="true"
    :aria-label="accessibleLabel"
  >
    <template v-if="variant === 'point'">
      <i class="u-spinner__dot" />
      <i class="u-spinner__dot" />
      <i class="u-spinner__dot" />
    </template>
  </span>
</template>

<style scoped>
.u-spinner {
  display: inline-block;
  border: var(--uilo-border-width-strong) solid var(--uilo-color-border-strong);
  border-top-color: var(--uilo-color-action-primary);
  border-radius: var(--uilo-radius-full);
  animation: u-spinner-rotate var(--uilo-duration-slow) linear infinite;
}

.u-spinner--sm {
  width: var(--uilo-size-14);
  height: var(--uilo-size-14);
}

.u-spinner--md {
  width: var(--uilo-size-20);
  height: var(--uilo-size-20);
}

.u-spinner--lg {
  width: var(--uilo-size-28);
  height: var(--uilo-size-28);
  border-width: var(--uilo-border-width-heavy);
}

@keyframes u-spinner-rotate {
  to {
    transform: rotate(360deg);
  }
}

.u-spinner--point {
  --u-spinner-dot: var(--uilo-space-2);

  display: inline-flex;
  align-items: center;
  gap: calc(var(--uilo-space-1) * 1.5);
  width: auto;
  height: auto;
  border: 0;
  color: var(--uilo-color-action-primary);
  animation: none;
}

.u-spinner--point.u-spinner--sm {
  --u-spinner-dot: var(--uilo-space-1);
}

.u-spinner--point.u-spinner--lg {
  --u-spinner-dot: calc(var(--uilo-space-2) + var(--uilo-space-1));
}

.u-spinner__dot {
  width: var(--u-spinner-dot);
  height: var(--u-spinner-dot);
  border-radius: var(--uilo-radius-full);
  background: currentcolor;
  animation: u-spinner-dot-bounce 1s ease-in-out infinite;
}

.u-spinner__dot:nth-child(2) {
  animation-delay: 0.15s;
}

.u-spinner__dot:nth-child(3) {
  animation-delay: 0.3s;
}

@keyframes u-spinner-dot-bounce {
  0%,
  80%,
  100% {
    opacity: 0.55;
    transform: translateY(0) scale(0.75);
  }

  40% {
    opacity: 1;
    transform: translateY(calc(var(--uilo-space-1) * -0.5)) scale(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .u-spinner {
    animation-duration: 1.5s;
  }

  .u-spinner__dot {
    opacity: 0.6;
    animation: none;
  }
}
</style>
