# BR Foot | Handoff atual

Atualizado em 05/12/2026. Fotografia atual para a próxima sessão; substituir integralmente na próxima atualização.

## Estado e objetivo
- Repositório: https://github.com/GOMZ797/BR-foot
- Branch de trabalho: `feature/lineup-suggestion-and-fatigue-alerts`
- PR: https://github.com/GOMZ797/BR-foot/pull/12
- Versão estável na `main`: v13.0.0.
- Objetivo imediato: liberar o HTML para teste real no iPhone XR sem retirar recursos ou quebrar saves.

## Conversão mobile
O jogo já é uma aplicação HTML autocontida, sem scripts ou assets externos. Foram preservados o motor, clubes, competições, navegação, saves e fluxos existentes.

A revisão mobile considerou:
- iPhone XR em 414×896 CSS px, DPR 2, retrato.
- Paisagem em 896×414 CSS px, DPR 2.
- `viewport-fit=cover`, safe-area do iOS, altura dinâmica, scroll e navegação inferior.
- Fonte de inputs em 16px para evitar zoom automático em campos.
- Botões, abas e controles secundários com altura mínima de 44px.
- Espaço inferior para a navegação fixa não encobrir conteúdo.

A versão HTML está íntegra no repositório, mas **a distribuição para jogar ainda não está resolvida**.

O link htmlpreview.github.io usado na tentativa anterior pode apresentar tela branca porque o serviço externo não tem acesso ao repositório privado. O link github.com/blob exibe código, não executa o jogo. Não classificar a versão como jogável até entregar um endereço de hospedagem executável ou um arquivo HTML que o usuário consiga abrir no Safari.

Não tornar o repositório público nem copiar o HTML para hospedagem pública sem autorização explícita do usuário. Próximo passo: definir distribuição privada segura ou obter autorização para publicar apenas uma cópia do HTML, sem abrir o repositório-fonte.

## Correções encontradas durante a auditoria
- A tela Elenco agora identifica um XI salvo mesmo quando o treinador muda a formação; mostra mensagem explícita e seleção segura.
- O teste de stress da escalação não exportava `validSaveData`, embora fizesse asserções sobre ela. Corrigido o export do harness.
- O relatório de carreira de 10 anos somava um fixture de regras sem `careerYears`/ `matches`, imprimindo `null` nos totais. O relatório agora filtra carreiras válidas.
- CSS mobile reforçado para alvos de toque secundários com mínimo de 44px.
- E2E recebeu cenário de mudança de formação e verificação de alvos secundários no viewport XR.

## Validações executadas nesta revisão
**Motor e combinações**
- Matriz exaustiva definida pelo projeto: 156.000 partidas (40 clubes, 1.560 confrontos ordenados, 25 pares de formação e quatro perfis de condição). Todas passaram.
- Stress de escalação: 2.000.000 decisões, duas seeds, 60 clubes e cinco formações. Nenhuma escalação inválida.
- Stress de partidas: 200.000 partidas completas, duas seeds; métricas e resultados ficaram dentro das faixas de sanidade.

**Suítes funcionais**
- Regressão: 15 temporadas simuladas, 11.400 jogos, stress e save válido.
- Partidas ao vivo: 100 jogos completos.
- Carreira longa: duas carreiras de dez temporadas (Série A e B), 15.200 jogos somados; regra sem aposentadoria/regressão preservada.
- Elencos: 40/40 clubes.
- Eventos: 120 meses, idempotência e sequência determinística.
- Finanças: amortização, inadimplência, bloqueio por sanção e 36 meses.
- Copa do Brasil: 40 participantes, 39 partidas.
- Regionais/base: cinco regionais, 218 partidas e fluxo de jovens.
- Migrações: 9/9 arquivos legados v2 a v9 convertidos e validados.

**Integridade do HTML**
- Sintaxe de `src/game.js` e do script incorporado compilou.
- Script incorporado em `index.html` é idêntico a `src/game.js`.
- HTML é autocontido, sem dependências externas detectadas.

## O que ainda NÃO foi validado
- Chromium E2E completo não foi executado nesta sessão; os testes XR estão escritos no repositório, mas a execução do navegador está pendente.
- Safari/WebKit real em um iPhone XR físico não foi testado.
- Não há confirmação do Quality Gate oficial no HEAD atual. As execuções de testes aqui foram feitas diretamente com os arquivos reais do repositório em ambiente JS isolado, não por `npm test` em clone local nem pelo GitHub Actions.
- Portanto não declarar “100% livre de bugs” nem “todas as permutações imagináveis testadas”. A matriz de 156 mil cobre todas as combinações formalmente definidas pelo teste; não todos os estados aleatórios possíveis do futebol.

## Próxima ação exata
1. Abrir o HTML da branch no Safari do iPhone XR e testar início de carreira, troca de telas, escalação, partida, save e recarga.
2. Exportar backup JSON antes de qualquer limpeza de dados. Confirmar se o Safari mantém save entre sessões e após fechar/reabrir.
3. Executar Chromium E2E e Quality Gate no HEAD final, conferir os três jobs.
4. Sincronizar branch com `main`, resolver divergência com segurança e integrar somente depois de CI aprovado.
5. Só depois do teste de uso iniciar a próxima melhoria do jogo.

## Instrução para a próxima sessão
Ler este arquivo, `PROJECT_CONTEXT.md`, `docs/ROADMAP.md` e `docs/UX_REFERENCE.md`; conferir o estado atual do PR e Actions. Não refazer trabalho registrado, não usar resultado de SHA antigo como aprovação do HEAD novo, e substituir o handoff ao encerrar.


## Calibração do duelo tático · 11/12/2026

Branch `feature/duelo-tatico-balanceado` sobre `feature/live-match-substitution-ux` (PR #14). A versão jogável está em `index.html`. O teste reproduzível é `npm run test:balance`.

Duas séries de 2.000 partidas por cenário, alternando o mando, totalizam 108.000 jogos rápidos. Em 4.000 jogos por cenário, o 71 venceu 531 em equilíbrio, 237 com pressão contra jogo direto, 974 com jogo direto contra pressão e 1.326 com o mesmo encaixe mais onze titulares repetidos e treinador tático 84 contra 62. O 85 venceu 1.565 nesse último cenário. A matriz mantém os estilos fixos. Nos dois lotes de 1.000 pares ao vivo, a reação do treinador do 71 partindo de um encaixe ruim rendeu +0,095 e +0,087 ponto por partida. Conferida a posse em 374.056 minutos simulados. Reproduzir com a semente padrão e com `BALANCE_SEED=294846977 npm run test:balance`. Os resultados medem o modelo do jogo.

O modo rápido e o ao vivo compartilham a decisão de posse, finalização e conversão em jogo corrido. Os modos ainda diferem em substituições, arbitragem e clima. O entrosamento usa a quantidade de titulares repetidos da última partida. Verificar a experiência no Safari do iPhone XR antes de fechar o aceite de interface.
