# 🧪 QA Playwright · SauceDemo Login Automation

![Playwright Tests](https://github.com/SEU_USUARIO/qa-playwright-saucedemo-login/actions/workflows/playwright.yml/badge.svg)

Automação E2E de **login e navegação** usando **Playwright + TypeScript**, com Page Object Model, massa de dados separada e pipeline de CI/CD via GitHub Actions.

Este é o **Projeto do Mês 1** de um portfólio de automação de QA construído mensalmente. Veja o [roadmap completo](#-roadmap-de-evolução-12-meses) no final deste README.

## 🎯 Objetivo

Demonstrar, com um caso de uso simples e real, boas práticas de automação de testes E2E:

- Page Object Model (POM)
- Fixtures customizadas do Playwright
- Separação de massa de dados
- Locators robustos (`data-test`, via `testIdAttribute`)
- Cenários positivos, negativos e data-driven
- Evidências automáticas em falha (trace, screenshot, vídeo)
- Pipeline de CI/CD rodando em cada push/PR

## 🛠️ Tecnologias

- [Playwright](https://playwright.dev/) (Test Runner + Browser Automation)
- TypeScript
- GitHub Actions (CI/CD)
- Node.js LTS

## 🌐 Site automatizado

[SauceDemo](https://www.saucedemo.com/) — aplicação pública mantida pela Sauce Labs especificamente para prática de automação de testes. Sem captcha, sem bloqueio anti-bot, estável para rodar em CI.

## ✅ Fluxos cobertos

- Login com usuário válido
- Login com usuário que possui falhas visuais propositais (`problem_user`)
- Login com usuário bloqueado (`locked_out_user`)
- Login com credenciais inválidas (usuário inexistente, senha incorreta, campos vazios)
- Fechamento da mensagem de erro e nova tentativa
- Logout e redirecionamento para tela de login
- Validação de elementos visíveis na tela de login

## 🧾 Cenários automatizados

| # | Cenário | Tipo |
|---|---------|------|
| 1 | Login com usuário padrão válido | Positivo |
| 2 | Login com usuário `problem_user` | Positivo |
| 3 | Login com usuário bloqueado | Negativo |
| 4 | Login com usuário inexistente | Negativo / massa inválida |
| 5 | Login com senha incorreta | Negativo / massa inválida |
| 6 | Login com usuário e senha vazios | Negativo / massa inválida |
| 7 | Login com senha vazia | Negativo / massa inválida |
| 8 | Fechar mensagem de erro e tentar novamente | Alternativo |
| 9 | Logout redireciona para login | Navegação |
| 10 | Elementos essenciais visíveis na tela de login | Validação de UI |

## 📁 Estrutura de pastas

```
qa-playwright-saucedemo-login/
├── .github/
│   └── workflows/
│       └── playwright.yml     # Pipeline de CI/CD
├── data/
│   └── users.ts                # Massa de dados (usuários, mensagens de erro)
├── fixtures/
│   └── fixtures.ts             # Fixtures customizadas (Page Objects injetados)
├── pages/
│   ├── LoginPage.ts             # Page Object da tela de login
│   └── InventoryPage.ts         # Page Object da tela de produtos
├── tests/
│   └── login.spec.ts            # Casos de teste
├── playwright.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

## 🚀 Como instalar

```bash
git clone https://github.com/SEU_USUARIO/qa-playwright-saucedemo-login.git
cd qa-playwright-saucedemo-login
npm install
npm run install:browsers
```

## ▶️ Como rodar localmente

```bash
npm test
```

## 🖥️ Como rodar com interface (headed)

```bash
npm run test:headed
```

Ou usando o modo UI interativo do Playwright:

```bash
npm run test:ui
```

## 🐞 Como rodar em modo debug

```bash
npm run test:debug
```

## 📊 Como visualizar o relatório

```bash
npm run report
```

Abre o relatório HTML gerado pelo Playwright, com passos, screenshots, vídeos e traces de cada execução.

## ⚙️ Como funciona a pipeline CI/CD

O workflow [`.github/workflows/playwright.yml`](.github/workflows/playwright.yml) roda automaticamente em todo `push` e `pull_request` para a branch `main`:

1. Faz checkout do repositório
2. Configura Node.js LTS com cache do npm
3. Instala as dependências (`npm ci`)
4. Instala os browsers do Playwright (Chromium)
5. Executa a suíte de testes
6. Publica o relatório HTML como artifact
7. Em caso de falha, publica traces/screenshots/vídeos como artifact adicional

## 📸 Evidências

> Seção reservada para prints do relatório HTML e da execução da pipeline no GitHub Actions.

- [ ] Print do relatório HTML local
- [ ] Print da execução da pipeline no GitHub Actions
- [ ] Print de um cenário de falha com trace viewer

## 🔭 Próximas melhorias

- [ ] Publicar relatório HTML via GitHub Pages
- [ ] Adicionar tags (`@smoke`, `@regression`) para execução seletiva
- [ ] Cobrir fluxo de carrinho e checkout (Mês 2)
- [ ] Testes cross-browser (Firefox, WebKit)
- [ ] Testes em viewport mobile
- [ ] Testes de acessibilidade com `@axe-core/playwright`
- [ ] Uso de `.env` para configuração por ambiente
- [ ] Conventional Commits + PR/Issue templates

## 🗺️ Roadmap de evolução (12 meses)

| Mês | Projeto | Foco técnico |
|-----|---------|---------------|
| 1 | Login e validações básicas (este projeto) | POM, fixtures, massa de dados, CI básico |
| 2 | E-commerce com carrinho | Fluxos multi-página, estado entre testes |
| 3 | Formulários e massa de dados | Data-driven testing avançado |
| 4 | Upload/download de arquivos | Manipulação de arquivos no Playwright |
| 5 | API + UI | Testes híbridos, setup via API |
| 6 | Cross-browser | Chromium, Firefox, WebKit |
| 7 | Mobile viewport | Testes responsivos |
| 8 | Relatórios avançados | Allure Report |
| 9 | Testes visuais | Visual regression testing |
| 10 | Acessibilidade | axe-core, WCAG |
| 11 | Pipeline robusta | Matrix builds, sharding, notificações |
| 12 | Projeto final | Consolidação de todas as práticas |

## ✍️ Autor

Projeto de portfólio de automação de QA, construído mensalmente como parte de um plano de evolução técnica em Playwright + TypeScript.
