import { expect, test } from '@playwright/test';
import { enterApp, seedUser } from './helpers';

test('valida campos obrigatorios e envia cadastro de prestador com dados ficticios', async ({ page }) => {
  await seedUser(page);
  let submitted: Record<string, unknown> | undefined;
  await page.route('**/providers/user/92001', (route) => route.fulfill({ status: 404, contentType: 'application/json', body: '{}' }));
  await page.route('**/providers', async (route) => {
    if (route.request().method() === 'POST') {
      submitted = route.request().postDataJSON();
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ id: 73002, ...submitted }) });
      return;
    }
    await route.continue();
  });

  await enterApp(page);
  await page.getByText('Cliente', { exact: true }).click();
  await page.getByText('Tornar-se Prestador').click();
  await page.getByText('Enviar Cadastro').click();
  await expect(page.getByText('Preencha todas as informacoes.')).toBeVisible();

  await page.getByPlaceholder('Ex: Eletricista').fill('Profissional de Teste');
  await page.getByPlaceholder('Sua cidade').fill('Caruaru');
  await page.getByPlaceholder('Digite seu CPF ou CNPJ').fill('00000000000');
  await page.getByPlaceholder('Ex: 3').fill('-1');
  await page.getByPlaceholder('Ex: Manha e tarde').fill('Horario de teste');
  await page.getByPlaceholder('Sim ou Nao').fill('Nao');
  await page.getByPlaceholder('Fale sobre seus servicos e experiencia...').fill('Servico ficticio para teste automatizado.');
  await page.getByText('Enviar Cadastro').click();
  await expect(page.getByText('Informe os anos de experiencia usando apenas numeros.')).toBeVisible();
  expect(submitted).toBeUndefined();
  await page.getByPlaceholder('Ex: 3').fill('3');
  await page.getByText('Enviar Cadastro').click();
  await expect.poll(() => submitted).toMatchObject({
    profession: 'Profissional de Teste',
    city: 'Caruaru',
    experienceYears: 3,
    user: { id: 92001 },
  });
  await expect(page.getByText('Cadastro enviado. Aguarde a aprovacao do administrador.')).toBeVisible();
});
