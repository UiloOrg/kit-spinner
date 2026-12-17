import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('spinner：像素尺寸与点状自定义颜色', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/?coverage=1');
  const scope = page.locator('#coverage-spinner');
  const line = scope.locator('#coverage-spinner-line');
  const point = scope.locator('#coverage-spinner-point');
  await expect(line).toHaveCount(1);
  await expect(point).toHaveCount(1);

  await expect(line).toHaveCSS('width', '24px');
  await expect(line).toHaveCSS('height', '24px');
  const lineStyle = await line.evaluate((element) => {
    const node = element as HTMLElement;
    return {
      height: node.style.getPropertyValue('height'),
      width: node.style.getPropertyValue('width'),
    };
  });
  expect(lineStyle.width).toBe('calc(24 * var(--uilo-unit))');
  expect(lineStyle.height).toBe('calc(24 * var(--uilo-unit))');

  const pointStyle = await point.evaluate((element) => {
    const node = element as HTMLElement;
    return {
      color: node.style.getPropertyValue('color'),
      dot: node.style.getPropertyValue('--u-spinner-dot'),
    };
  });
  expect(pointStyle.dot).toBe('calc(20 * var(--uilo-unit))');
  expect(pointStyle.color).toBe('var(--uilo-color-state-success)');
  await expect(point.locator('.u-spinner__dot')).toHaveCount(3);
  await expect(point.locator('.u-spinner__dot').first()).toHaveCSS('width', '20px');

  const colored = scope.locator('#coverage-spinner-colored');
  await expect(colored).toHaveCount(1);
  const expectedColor = await colored.evaluate((element) => {
    const probe = element.ownerDocument.createElement('span');
    probe.style.color = 'var(--uilo-color-state-danger)';
    element.ownerDocument.body.append(probe);
    const color = getComputedStyle(probe).color;
    probe.remove();
    return color;
  });
  await expect(colored).toHaveCSS('border-top-color', expectedColor);
  const coloredStyle = await colored.evaluate((element) =>
    (element as HTMLElement).style.getPropertyValue('border-top-color'),
  );
  expect(coloredStyle).toBe('var(--uilo-color-state-danger)');

  await scope.scrollIntoViewIfNeeded();
  await captureStep(page, testInfo, '01-pixel-sizes', {
    selector: '#coverage-spinner-point',
  });

  expect(errors).toEqual([]);
});
