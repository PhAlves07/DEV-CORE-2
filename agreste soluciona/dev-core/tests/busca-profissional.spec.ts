import { expect, test } from '@playwright/test';
import { enterApp } from './helpers';

const provider = {
  id: 73001,
  name: 'Eletricista E2E',
  profession: 'Eletricista',
  city: 'Caruaru',
  experienceYears: 5,
  availability: 'Manha e tarde',
  rating: 4.5,
  reviewsCount: 2,
};

test('busca profissionais, estado vazio e falha de API', async ({ page }) => {
  await page.route('**/providers/search**', async (route) => {
    const url = new URL(route.request().url());
    if (url.searchParams.get('name') === 'termo-sem-correspondencia-e2e') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: '[]' });
      return;
    }
    if (url.searchParams.get('name') === 'erro-api-e2e') {
      await route.fulfill({ status: 503, contentType: 'application/json', body: '{"message":"indisponivel"}' });
      return;
    }
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([provider]) });
  });

  await enterApp(page);
  await page.getByPlaceholder(/No que/).fill('Eletricista');
  const firstResponse = page.waitForResponse((r) => r.url().includes('/providers/search') && r.status() === 200);
  await page.getByText('Pesquisar', { exact: true }).click();
  const response = await firstResponse;
  expect(response.ok()).toBeTruthy();
  await expect(page.getByText(provider.name)).toBeVisible();
  await expect(page.getByText(provider.city)).toBeVisible();
  await expect(page.getByText('4.5 (2 avaliacoes)')).toBeVisible();

  const search = page.getByPlaceholder('Buscar por nome');
  await search.fill('termo-sem-correspondencia-e2e');
  await expect(page.getByText(/Nenhum prestador/)).toBeVisible();
  await expect(search).toBeEnabled();

  await search.fill('erro-api-e2e');
  await expect(page.getByText('Nao foi possivel carregar prestadores. Tente novamente.')).toBeVisible();
  await expect(search).toBeEnabled();
});

test('mede 10 tempos de resposta da API e renderizacao', async ({ page }) => {
  await page.route('**/providers/search**', async (route) => {
    const name = new URL(route.request().url()).searchParams.get('name') ?? '';
    const result = name.startsWith('medicao-e2e-')
      ? { ...provider, name: `${provider.name} ${name.slice('medicao-e2e-'.length)}` }
      : provider;
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([result]) });
  });
  await enterApp(page);
  await page.getByPlaceholder(/No que/).fill('iniciar busca');
  const initialResponse = page.waitForResponse((r) => r.url().includes('/providers/search'));
  await page.getByText('Pesquisar', { exact: true }).click();
  await initialResponse;
  const search = page.getByPlaceholder('Buscar por nome');
  const apiMs: number[] = [];
  const renderMs: number[] = [];
  const starts = new Map<string, number>();
  page.on('request', (request) => {
    if (request.url().includes('/providers/search')) starts.set(request.url(), Date.now());
  });

  for (let i = 0; i < 10; i += 1) {
    const responsePromise = page.waitForResponse((r) => r.url().includes('/providers/search') && r.url().includes(`medicao-e2e-${i}`));
    await search.fill(`medicao-e2e-${i}`);
    const response = await responsePromise;
    const received = Date.now();
    await expect(page.getByText(`${provider.name} ${i}`)).toBeVisible();
    const rendered = Date.now();
    apiMs.push(received - (starts.get(response.url()) ?? received));
    renderMs.push(rendered - received);
    expect(response.ok()).toBeTruthy();
  }

  const sorted = [...apiMs].sort((a, b) => a - b);
  const summary = {
    samples: apiMs.length,
    apiMeanMs: Number((apiMs.reduce((a, b) => a + b, 0) / apiMs.length).toFixed(2)),
    apiMinMs: sorted[0],
    apiMaxMs: sorted.at(-1),
    apiP95Ms: sorted[Math.ceil(sorted.length * 0.95) - 1],
    renderMeanMs: Number((renderMs.reduce((a, b) => a + b, 0) / renderMs.length).toFixed(2)),
    apiSamplesMs: apiMs,
    renderSamplesMs: renderMs,
  };
  console.log(`BUSCA_PERFORMANCE ${JSON.stringify(summary)}`);
});
