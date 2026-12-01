import { expect, type Page } from '@playwright/test';

export async function enterApp(page: Page) {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.getByText('Toque para continuar').click();
  await expect(page.getByText('Pesquisar', { exact: true })).toBeVisible();
}

export async function seedUser(page: Page) {
  await page.addInitScript(() => {
    localStorage.setItem('@user', JSON.stringify({
      id: 92001,
      name: 'Cliente de Teste E2E',
      email: 'e2e@example.test',
      phone: '81999999999',
    }));
  });
}
