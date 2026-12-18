import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { h } from 'vue';

import { UiloConfigProvider, enUS, zhCN } from '@uilo/kit-config';

import { USpinner } from '../src';

describe('USpinner', () => {
  it('暴露 status 语义与尺寸', () => {
    const wrapper = mount(USpinner, { props: { size: 'lg', label: '加载中' } });
    expect(wrapper.attributes('role')).toBe('status');
    expect(wrapper.attributes('aria-label')).toBe('加载中');
    expect(wrapper.attributes('aria-busy')).toBe('true');
    expect(wrapper.classes()).toContain('u-spinner--lg');
  });

  it('未传 label 时使用当前语言默认文案', () => {
    const zh = mount(USpinner);
    expect(zh.attributes('aria-label')).toBe('加载中…');

    const en = mount(UiloConfigProvider, {
      props: { config: { locale: enUS, localeName: 'en-US' } },
      slots: { default: () => h(USpinner) },
    });
    expect(en.find('.u-spinner').attributes('aria-label')).toBe('Loading…');

    const custom = mount(UiloConfigProvider, {
      props: { config: { locale: zhCN, localeName: 'zh-CN' } },
      slots: { default: () => h(USpinner, { label: '同步中' }) },
    });
    expect(custom.find('.u-spinner').attributes('aria-label')).toBe('同步中');
  });

  it('支持点状形态、token 颜色与像素尺寸', () => {
    const wrapper = mount(USpinner, {
      props: { variant: 'point', color: 'var(--uilo-color-action-danger)', size: 32 },
    });
    expect(wrapper.classes()).toContain('u-spinner--point');
    expect(wrapper.attributes('style')).toContain('--uilo-color-action-danger');
    expect(wrapper.attributes('style')).toContain('calc(32 * var(--uilo-unit))');
  });

  it('线状形态支持像素尺寸与自定义颜色', () => {
    const wrapper = mount(USpinner, {
      props: { size: 24, color: 'var(--uilo-color-action-primary)' },
    });
    const style = wrapper.attributes('style') ?? '';
    expect(style).toContain('width: calc(24 * var(--uilo-unit))');
    expect(style).toContain('height: calc(24 * var(--uilo-unit))');
    expect(style).toContain('border-top-color: var(--uilo-color-action-primary)');
  });
});
