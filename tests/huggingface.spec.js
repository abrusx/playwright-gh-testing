const { test, expect } = require('@playwright/test');

test.describe('Проверка сайта Hugging Face', () => {
  test('проверка основных текстов на главной странице', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle(/Hugging Face/);
    await expect(page.locator('h1')).toContainText('The AI community building the future.');
    await expect(page.getByRole('link', { name: 'Models', exact: true }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: 'Datasets', exact: true }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: 'Spaces', exact: true }).first()).toBeVisible();
  });

  test('работа с фильтрами и формой поиска моделей', async ({ page }) => {
    await page.goto('/models');

    await page.getByRole('link', { name: 'Text Generation', exact: true }).first().click();
    await expect(page).toHaveURL(/pipeline_tag=text-generation/);

    const searchInput = page.getByPlaceholder('Filter by name');
    await expect(searchInput).toBeVisible();
    await searchInput.fill('llama');

    await expect(page).toHaveURL(/search=llama/);

    const firstResult = page.locator('article a').first();
    await expect(firstResult).toBeVisible();
    await expect(firstResult).toContainText(/llama/i);
  });

  test('переход на другую страницу по навигации', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('link', { name: 'Datasets', exact: true }).first().click();

    await expect(page).toHaveURL(/\/datasets/);
    await expect(page.locator('h1')).toContainText('Datasets');
  });

  test('негативный тест: поиск несуществующей модели', async ({ page }) => {
    await page.goto('/models');

    const searchInput = page.getByPlaceholder('Filter by name');
    await searchInput.fill('qwertyzxcv123987nonexistent');

    await expect(page).toHaveURL(/search=qwertyzxcv123987nonexistent/);
    await expect(page.locator('article')).toHaveCount(0);
  });

  test('негативный тест: переход на несуществующую страницу (404)', async ({ page }) => {
    const response = await page.goto('/some-fake-page-404-test');

    expect(response.status()).toBe(404);
    await expect(page.locator('body')).toContainText(/404|not found/i);
  });
});
