# Retomada do BR Foot

Leia [AGENTS.md](../AGENTS.md), [PROJECT_CONTEXT.md](../PROJECT_CONTEXT.md) e o [roadmap](ROADMAP.md). Confira as branches e os PRs no GitHub antes de editar.

## Onde continuar

- A `main` em `645fad0` recebeu a v14 pelo [PR #20](https://github.com/GOMZ797/BR-foot/pull/20). O [Quality Gate da integração](https://github.com/GOMZ797/BR-foot/actions/runs/48993861557) passou nos três jobs. Os incrementos antigos de calendário, escalação, interface e duelo tático já estão incluídos. Evite reaplicá-los.
- Retome a v15 na ponta de `feature/v15-emprestimos`, no [PR #21](https://github.com/GOMZ797/BR-foot/pull/21) para `main`. Se já estiver integrado, parta da `main` atualizada. A revisão `7b7df15` contém os empréstimos e passou no [Quality Gate anterior](https://github.com/GOMZ797/BR-foot/actions/runs/48993922151). A revisão de código `4849bff` acrescenta propostas concorrentes. Confira os três jobs para o SHA atual do PR com `gh pr checks 21` e verifique novamente após o merge.
- A versão estável declarada continua v13.0.0. Para fechar a v14, ainda faltam o teste físico de retomada e backup no Safari do iPhone XR e a confirmação da publicação.

## O que preservar na v15

Empréstimos dividem o salário igualmente. O clube que recebe assume o real excedente se o valor for ímpar. A opção de compra tem preço fixo. Devolva o atleta antes da contagem anual do contrato se a opção não for exercida.

Em Mercado → Propostas, os compradores aparecem por atleta, com o maior valor primeiro. A contraproposta aceita atualiza o preço e aguarda a decisão do treinador. Só a venda confirmada move o jogador e encerra as demais ofertas por ele. A rodada 35 substitui a janela da rodada 10. A rodada 38 encerra a última janela. O save v15 continua aceitando propostas com os três campos originais.

## Evidências locais de 4849bff

- `npm test` inclui `tests/player-loans.js`, `tests/competing-offers.js`, migrações, finanças, partidas rápidas e ao vivo e carreiras longas. A suíte passou com o script embutido idêntico a `src/game.js`.
- Chromium passou em 182 verificações, sem erros de console ou exceções. O fluxo abre Propostas pelo Início, negocia, recarrega, confirma a venda e recusa uma oferta bloqueada. A captura de tela fica em `tests/artifacts/market-offers-mobile.png`.
- `node tests/market-windows.js` simula duas carreiras por clube das Séries A e B sem intervir no mercado. Das 80 carreiras, 80 alcançaram a rodada 10 e 66 chegaram à 35. Das 146 janelas, 129 tiveram concorrência. As 867 propostas passaram na validação ao abrir a janela. Esses números descrevem a amostra.

## Contratos da v15

No PR #21, a partir de 86f6c66, rode node tests/contracts.js e npm test. Teste específico aprovado localmente em 16/12. Verifique o Quality Gate da ponta para navegador e stress. Safari no XR físico e publicação continuam pendentes.

Renovar e contratar livres usam a mesma confirmação. As luvas saem do caixa ao assinar. A projeção considera a diferença mensal, custos operacionais e reserva. A multa limita novas ofertas e contrapropostas. Não força a saída nem reduz ofertas já recebidas.

## Próxima ação

Confira a CI, depois avance em empresários e pedidos de saída. Verifique a interação com a multa e a lista de propostas antes de mudar a decisão de venda.

## Implantação de teste no XR

PR #21, jogo de 0d2283a. Em ambiente isolado, instale Playwright 1.56.1 e WebKit, rode node tests/webkit-xr.js na raiz e confira as capturas. Teste de toque, rotação, retomada em perfil persistente e importação em outro perfil. Consulte a execução do SHA atual antes de distribuir index.html. WebKit Linux não certifica o Safari físico.
