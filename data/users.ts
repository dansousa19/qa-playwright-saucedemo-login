export interface Credentials {
  username: string;
  password: string;
}

// Usuários fixos do SauceDemo (aplicação pública de prática, senha padrão para todos).
export const users = {
  standard: { username: 'standard_user', password: 'secret_sauce' },
  problem: { username: 'problem_user', password: 'secret_sauce' },
  performanceGlitch: { username: 'performance_glitch_user', password: 'secret_sauce' },
  lockedOut: { username: 'locked_out_user', password: 'secret_sauce' },
} satisfies Record<string, Credentials>;

export const errorMessages = {
  lockedOut: 'Epic sadface: Sorry, this user has been locked out.',
  invalidCredentials: 'Epic sadface: Username and password do not match any user in this service',
  missingUsername: 'Epic sadface: Username is required',
  missingPassword: 'Epic sadface: Password is required',
};

export const invalidCredentialsData: { scenario: string; credentials: Credentials; expectedError: string }[] = [
  {
    scenario: 'usuário inexistente',
    credentials: { username: 'usuario_invalido', password: 'secret_sauce' },
    expectedError: errorMessages.invalidCredentials,
  },
  {
    scenario: 'senha incorreta',
    credentials: { username: 'standard_user', password: 'senha_errada' },
    expectedError: errorMessages.invalidCredentials,
  },
  {
    scenario: 'usuário e senha vazios',
    credentials: { username: '', password: '' },
    expectedError: errorMessages.missingUsername,
  },
  {
    scenario: 'senha vazia',
    credentials: { username: 'standard_user', password: '' },
    expectedError: errorMessages.missingPassword,
  },
];
