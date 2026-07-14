import { test, expect } from '../fixtures/fixtures';
import { users, invalidCredentialsData, errorMessages } from '../data/users';

test.describe('Login - cenários positivos', () => {
  test('deve logar com sucesso usando um usuário padrão válido', async ({ loginPage, inventoryPage }) => {
    await loginPage.login(users.standard);

    await inventoryPage.expectLoaded();
  });

  test('deve logar com sucesso mesmo com o usuário com falhas de UI conhecidas (problem_user)', async ({
    loginPage,
    inventoryPage,
  }) => {
    await loginPage.login(users.problem);

    await inventoryPage.expectLoaded();
  });
});

test.describe('Login - cenários negativos', () => {
  test('não deve permitir login de usuário bloqueado', async ({ loginPage }) => {
    await loginPage.login(users.lockedOut);

    await loginPage.expectErrorMessage(errorMessages.lockedOut);
    await expect(loginPage.page).toHaveURL('https://www.saucedemo.com/');
  });

  for (const { scenario, credentials, expectedError } of invalidCredentialsData) {
    test(`não deve permitir login com massa inválida: ${scenario}`, async ({ loginPage }) => {
      await loginPage.login(credentials);

      await loginPage.expectErrorMessage(expectedError);
    });
  }

  test('deve permitir fechar a mensagem de erro e tentar novamente', async ({ loginPage }) => {
    await loginPage.login({ username: 'usuario_invalido', password: 'x' });
    await loginPage.expectErrorMessage(errorMessages.invalidCredentials);

    await loginPage.errorCloseButton.click();
    await expect(loginPage.errorMessage).toBeHidden();

    await loginPage.expectLoginFormVisible();
  });
});

test.describe('Login - navegação e logout', () => {
  test('deve redirecionar para a tela de login após logout', async ({ loginPage, inventoryPage }) => {
    await loginPage.login(users.standard);
    await inventoryPage.expectLoaded();

    await inventoryPage.logout();

    await expect(loginPage.page).toHaveURL('https://www.saucedemo.com/');
    await loginPage.expectLoginFormVisible();
  });

  test('deve exibir todos os elementos essenciais da tela de login', async ({ loginPage }) => {
    await loginPage.expectLoginFormVisible();
  });
});
