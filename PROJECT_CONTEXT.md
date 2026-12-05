# BR Foot | Contexto do projeto

Atualizado em 05/12/2026. Este arquivo substitui o estado anterior; não manter registros históricos aqui.

## Produto
BR Foot (Brasil Manager 26) é um simulador de carreira e gestão de futebol brasileiro, executado localmente no navegador. Diretriz: **realismo no motor, simplicidade na mão do jogador**. EA SPORTS FC 26 é referência de organização e experiência, nunca de código, telas, textos, marcas ou assets.

## Estado vigente
- Release estável declarada: v13.0.0.
- Repositório: https://github.com/GOMZ797/BR-foot
- Branch estável: `main`, conferida no commit `8d58c668a7a6211d3a91bc9437ec0019905f183d`.
- Entrega em validação: [PR #12](https://github.com/GOMZ797/BR-foot/pull/12), branch `feature/lineup-suggestion-and-fatigue-alerts`.
- PR #12 acrescenta XI sugerido/salvo, fallback para lesões e alertas de desgaste. A correção atual também avisa quando a formação muda.
- Não integrar PR #12 antes do Quality Gate completo no head atual.

## Sistemas existentes
Brasileirão A/B (20 clubes por divisão), Copa do Brasil, Libertadores simplificada, cinco copas macro-regionais, mercado, finanças, diretoria, notícias, partidas ao vivo e base anual de jovens com potencial estimado.

## Decisões aprovadas e permanentes
1. Não aposentar jogadores automaticamente.
2. Não reduzir atributos técnicos por idade.
3. Preservar saves, histórico e compatibilidade nas migrações.
4. Navegação principal em cinco áreas: Início, Elenco, Competições, Mercado e Clube.
5. Mobile com navegação inferior; desktop com barra lateral.
6. Mostrar opções avançadas progressivamente. Ações visíveis devem funcionar e dar feedback.
7. Não fazer reescrita grande. Evoluir a lógica incrementalmente e manter `src/game.js` idêntico ao JavaScript incorporado em `index.html`.
8. Trabalhar em branches e integrar por PR. Nunca gravar diretamente em `main`.

## Arquitetura e qualidade
- `index.html`: versão jogável e distribuível.
- `src/game.js`: fonte legível da lógica, espelhada no HTML.
- `tests/`: testes de regressão, simulação, stress e Chromium E2E.
- `.github/workflows/quality.yml`: três jobs obrigatórios: funcional/simulação, Chromium E2E e stress.
- Requer Node.js 22 para testes locais. O jogo abre diretamente no navegador, sem servidor.

## Limites conhecidos
Não há Série C/D, suspensão acumulada ou estaduais completos. Os cinco regionais são macro-regionais; Libertadores e elencos são simplificados/procedurais. O calendário ainda não integra todos os torneios em uma cronologia única. Não anunciar sistemas que ainda não existem.

## Continuidade
O GitHub é a fonte de verdade. Em cada sessão, substituir o estado vigente deste arquivo e de `docs/HANDOFF.md` / `docs/ROADMAP.md`; não acrescentar diários cumulativos. O histórico de código já fica nos commits e PRs. Consultar PRs, branches e Actions antes de agir. Nunca registrar tokens, credenciais ou saves pessoais.
