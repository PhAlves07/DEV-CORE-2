import { expect, test } from '@playwright/test';
import { enterApp, seedUser } from './helpers';

test('avalia servico concluido e confirma o envio', async ({ page }) => {
  await seedUser(page);
  await page.route('**/service-requests/client/**', (route) => route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify([{ id: 81001, providerId: 73001, providerName: 'Prestador E2E', status: 'COMPLETED' }]),
  }));
  await page.route('**/providers/user/92001', (route) => route.fulfill({ status: 404, contentType: 'application/json', body: '{}' }));
  await page.route('**/reviews**', async (route) => {
    if (route.request().method() === 'POST') {
      const body = route.request().postDataJSON();
      expect(body).toMatchObject({ serviceRequestId: 81001, clientId: 92001, providerId: 73001, rating: 5, comment: '' });
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ id: 99001, ...body }) });
      return;
    }
    await route.continue();
  });
  await enterApp(page);
  await page.getByText('Cliente', { exact: true }).click();
  await page.getByText('Minhas Solicitacoes').click();
  await expect(page.getByText('Prestador E2E')).toBeVisible();
  await page.getByText('Avaliar Prestador').click();
  await page.getByText('Enviar Avaliacao').click();
  await expect(page.getByText('Avaliacao enviada com sucesso.')).toBeVisible();
});
