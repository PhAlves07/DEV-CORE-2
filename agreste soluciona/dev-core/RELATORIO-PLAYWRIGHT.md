# Relatorio tecnico de testes Playwright — Agreste Soluciona

Data da execucao: 01/12/2026

## Configuracao

- Frontend: `agreste soluciona/dev-core`, Expo SDK `~58.0.26`, React Native Web.
- Playwright: `@playwright/test` `1.65.1`; Node.js `v26.13.1`.
- Navegador: Chromium para Desktop Chrome, instalado pelo Playwright (Chrome for Testing `159.0.8154.6`).
- Aplicacao web: `http://localhost:8081`; `webServer` inicia `npm run web -- --host localhost --port 8081`.
- Relatorio Playwright: `playwright-report/index.html` (gerado automaticamente pelo reporter HTML).
- Evidencias de falha: screenshots configurados em `only-on-failure`; traces configurados em `on-first-retry`, com uma tentativa adicional. A execucao final passou sem novas falhas, portanto nao gerou evidencias de falha novas. Screenshots de tentativas que falharam durante o ajuste foram mantidos na pasta `test-results` local, ignorada pelo Git.
- `npm install` informou 15 alertas de auditoria na arvore de dependencias: 1 baixo, 4 moderados, 8 altos e 2 criticos. Nao foi executado `npm audit fix`.

Arquivos criados: `playwright.config.ts`, pasta `tests/` com os tres specs e `helpers.ts`, `.gitignore` local e este relatorio. `package.json` recebeu scripts E2E e `@playwright/test`; o lockfile foi atualizado para essa dependencia. `src/screen/ProvidersFeed/index.tsx` recebeu tratamento visivel para falhas de busca.

## Analise dos fluxos

- Busca: `ProvidersFeed` filtra por nome, profissao e cidade via `GET /providers/search`; usa debounce de 350 ms. O DTO da resposta inclui nome, profissao, cidade, experiencia, disponibilidade, nota e quantidade de avaliacoes.
- Cadastro de prestador: e feito na tela `Provider`, para um usuario ja autenticado, via `POST /providers`. Campos obrigatorios: profissao, cidade, CPF/CNPJ, anos de experiencia, disponibilidade, indicacao de certificado e descricao. Experiencia precisa ser numerica e nao negativa. O backend associa o usuario existente e cria o prestador como nao aprovado. Email e senha pertencem ao cadastro de conta de cliente, nao ao formulario de prestador.
- Avaliacao: existe em `ReviewProvider`, acessada a partir de uma solicitacao concluida. Envia `POST /reviews`; nota inicial e 5, comentario e opcional. O backend aceita notas de 1 a 5, exige solicitacao concluida e correspondencia entre cliente, prestador e solicitacao. `ReviewService` nao verifica avaliacao previa para a solicitacao, entao nao ha bloqueio de duplicidade implementado.

## Resultados finais

Execucao consolidada: `npm run test:e2e` — **4 aprovados, 0 reprovados, 0 ignorados**. Os tres arquivos tambem foram executados individualmente e passaram.

| Funcionalidade | Cenario | Resultado | Observacao |
|---|---|---|---|
| Busca | Busca com resultados | PASS | UI comparada com campos do DTO de resposta simulado. |
| Busca | Busca sem resultados | PASS | Estado vazio exibido; campo continua habilitado. |
| Busca | Erro da API | PASS | Resposta 503 simulada; mensagem de erro agora e distinta do estado vazio. |
| Busca | Tempo de resposta | MEDIDO | Dez amostras, detalhes abaixo. |
| Avaliacao | Nota valida | PASS | Solicitacao concluida simulada; nota padrao 5 enviada e confirmada na UI. |
| Avaliacao | Nota nao selecionada | BLOCKED | A interface inicia com nota 5 selecionada e nao oferece estado sem nota. Validacao de nota nula/invalida existe no backend, mas nao foi exercitada via UI. |
| Avaliacao | Comentario vazio | PASS | Campo opcional enviado vazio; resposta simulada confirmou o sucesso. |
| Avaliacao | Avaliacao duplicada | NOT IMPLEMENTED | O backend nao verifica duplicidade em `ReviewService`; nao foi feita gravacao real para testar persistencia. |
| Cadastro do prestador | Cadastro valido | PASS | Formulario enviado com dados ficticios e resposta de API simulada. |
| Cadastro do prestador | Campos obrigatorios vazios | PASS | Interface exibe validacao e nao envia requisicao. |
| Cadastro do prestador | Experiencia invalida | PASS | Experiencia negativa bloqueada antes do envio. |
| Cadastro do prestador | E-mail invalido/duplicado | BLOCKED | Formulario de prestador nao possui campo de email; email e unicidade pertencem ao cadastro de conta. |
| Cadastro do prestador | Senha invalida | BLOCKED | Formulario de prestador nao possui campo ou regra de senha; exige usuario autenticado. |

## Desempenho da busca

Medicoes finais capturadas no Chromium durante a execucao consolidada:

- Amostras: 10.
- Tempo medio da requisicao ate a resposta observada pelo browser: **11,4 ms**.
- Minimo: **5 ms**; maximo: **23 ms**; P95 (nearest-rank): **23 ms**.
- Tempo medio da resposta ate a renderizacao do resultado novo: **11,0 ms**.
- Amostras da requisicao: 18, 9, 11, 7, 12, 11, 11, 23, 7, 5 ms.
- Amostras da renderizacao: 24, 6, 10, 11, 10, 11, 7, 9, 12, 10 ms.

**Limite da medicao:** as requisicoes de busca foram interceptadas no Playwright e respondidas por fixture local. Os tempos representam a travessia browser/interceptacao e a renderizacao no ambiente local; nao medem o backend real, a rede ate o backend, nem o banco. Nao devem ser usados como SLA ou benchmark de producao.

## Defeitos, limites e evidencias

- **Tratamento de falha da busca:** antes do ajuste, `ProvidersFeed` apenas registrava o erro no console; a lista podia ser apresentada como se estivesse vazia. A causa era a ausencia de estado de erro no `catch`. A tela agora limpa resultados antigos e mostra uma mensagem de falha, mantendo os filtros disponiveis. Nenhuma regra de negocio foi alterada.
- **Duplicidade de avaliacoes:** `ReviewService.createReview` valida nota, conclusao e relacoes da solicitacao, mas nao procura uma avaliacao existente. Assim, a regra atual nao impede duplicatas. Sugestao: definir a regra de produto e, se for impedir, impor unicidade por solicitacao no servico e banco, com tratamento de conflito.
- **Validacao de nota na UI:** a interface sempre inicia com 5, entao o caso sem nota nao pode ser alcançado por interacao normal. A API valida intervalo de 1 a 5.
- **Integracao real:** todas as chamadas mutaveis foram simuladas por `page.route`; nao houve cadastro nem avaliacao persistidos e nenhum banco foi alterado. Por isso, a confirmacao do backend real e da conexao com o banco permanece BLOCKED.
- **Relatorio HTML:** `playwright-report/index.html`.
- **Screenshots/traces:** o Playwright foi configurado para salva-los em `test-results/` em falha/retry. A execucao final aprovada nao produziu novos arquivos; essa pasta local contem screenshots das falhas temporarias encontradas durante o desenvolvimento dos testes. Traces nao foram gerados porque a tentativa adicional nao precisou ser usada.
- **Logs:** saida de `npm run test:e2e`; as metricas estao registradas com o prefixo `BUSCA_PERFORMANCE` no log da execucao.
- **Log salvo:** `playwright-run.log`.

## Conclusao

Os fluxos de busca, avaliacao e cadastro passaram nos cenarios de UI exercitados em Chromium com respostas controladas. A busca agora apresenta erro explicitamente. A avaliacao depende de uma solicitacao concluida e a interface preseleciona nota 5. O backend nao implementa prevencao de duplicidade. A validacao de email e senha nao pertence ao cadastro de prestador. A suite ainda precisa de ambiente de integracao seguro com backend e banco de teste para confirmar gravacoes e erros reais; nao houve evidencias de defeitos de conexao ou persistencia nesta execucao isolada.
