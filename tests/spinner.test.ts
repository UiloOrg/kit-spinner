import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import USpinner from '../src/USpinner.vue';

describe('USpinner', () => {
  it('暴露 status 语义与尺寸', () => {
    const wrapper = mount(USpinner, { props: { size: 'lg', label: '加载中' } });
    expect(wrapper.attributes('role')).toBe('status');
    expect(wrapper.attributes('aria-label')).toBe('加载中');
    expect(wrapper.classes()).toContain('u-spinner--lg');
  });
});
