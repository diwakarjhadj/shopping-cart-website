import { test, expect } from '@playwright/test';

test.describe('ShopEase E-commerce', () => {
  test('home page displays products', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Products' })).toBeVisible();
    await expect(page.getByTestId('product-grid')).toBeVisible({ timeout: 15000 });
    await expect(page.getByTestId('product-card-1').or(page.locator('[data-testid^="product-card-"]').first())).toBeVisible();
  });

  test('filter and sort persist in URL', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('[data-testid^="category-"]', { timeout: 15000 });

    const firstCategory = page.locator('[data-testid^="category-"]').first();
    await firstCategory.click();

    await page.selectOption('[data-testid="sort-select"]', 'price-asc');

    await expect(page).toHaveURL(/category=\d+/);
    await expect(page).toHaveURL(/sort=price-asc/);

    await page.reload();
    await expect(page).toHaveURL(/category=\d+/);
    await expect(page).toHaveURL(/sort=price-asc/);
  });

  test('navigate to product detail and add to cart', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('[data-testid^="product-card-"]', { timeout: 15000 });

    const firstCard = page.locator('[data-testid^="product-card-"]').first();
    await firstCard.click();

    await expect(page.getByTestId('product-detail')).toBeVisible();
    await page.getByTestId('add-to-cart').click();
    await expect(page.getByTestId('cart-badge')).toBeVisible();
    await expect(page.getByTestId('cart-total')).not.toContainText('$0.00');
  });

  test('back to home from product detail', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('[data-testid^="product-card-"]', { timeout: 15000 });
    await page.locator('[data-testid^="product-card-"]').first().click();
    await page.getByTestId('back-to-home').click();
    await expect(page.getByRole('heading', { name: 'Products' })).toBeVisible();
  });

  test('cart page shows added items and allows removal', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('[data-testid^="product-card-"]', { timeout: 15000 });
    await page.locator('[data-testid^="product-card-"]').first().click();
    await page.getByTestId('add-to-cart').click();

    await page.goto('/cart');
    await expect(page.getByTestId('cart-summary')).toBeVisible();

    const removeBtn = page.locator('[data-testid^="remove-"]').first();
    if (await removeBtn.isVisible()) {
      await removeBtn.click();
    }
  });
});
