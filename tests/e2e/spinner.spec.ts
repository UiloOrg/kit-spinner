import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('spinner：尺寸、默认文案、颜色与点状形态', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);

  const basic = page.locator('#basic');
  await expect(basic.locator('.u-spinner')).toHaveCount(3);
  await expect(basic.locator('.u-spinner').nth(0)).toHaveAttribute('aria-label', '加载中…');
  await expect(basic.locator('.u-spinner').nth(1)).toHaveAttribute('aria-busy', 'true');
  await expect(basic.locator('.u-spinner').nth(2)).toHaveAttribute('aria-label', '正在下载');
  await expect(basic.locator('.u-spinner--sm')).toHaveCount(1);
  await expect(basic.locator('.u-spinner--lg')).toHaveCount(1);
  await captureStep(page, testInfo, '01-basic');

  const features = page.locator('#features');
  await expect(features.locator('.u-spinner')).toHaveCount(2);
  await expect(features.locator('.u-spinner--point')).toHaveCount(1);
  await expect(features.locator('.u-spinner__dot')).toHaveCount(3);
  await expect(features.locator('.u-spinner--line')).toHaveAttribute(
    'style',
    /--uilo-color-action-primary/,
  );
  await captureStep(page, testInfo, '02-features');

  expect(errors).toEqual([]);
});
